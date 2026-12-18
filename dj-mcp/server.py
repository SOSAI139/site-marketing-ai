import os, secrets
from pathlib import Path
from fastapi import FastAPI, UploadFile, File, Header, HTTPException
from fastapi.responses import FileResponse
from fastmcp import FastMCP
import numpy as np, librosa, soundfile as sf

DATA=Path(os.environ.get("DJ_DATA_DIR","/tmp/babe-killa-audio")).resolve()
DATA.mkdir(parents=True,exist_ok=True)
TOKEN=os.environ.get("DJ_API_TOKEN","")
if not TOKEN:
    raise RuntimeError("DJ_API_TOKEN must be configured before starting the service.")
mcp=FastMCP("Babe Killa DJ Studio")

def auth(value):
    if not value or not secrets.compare_digest(value.removeprefix("Bearer ").strip(),TOKEN):
        raise HTTPException(status_code=401,detail="Unauthorized")

def safe_file(name):
    p=(DATA/Path(name).name).resolve()
    if DATA not in p.parents or not p.is_file(): raise ValueError("Media file not found.")
    return p

@mcp.tool()
def list_audio_files()->list:
    """List uploaded audio tracks in the temporary studio library."""
    return [{"name":p.name,"bytes":p.stat().st_size} for p in sorted(DATA.iterdir()) if p.is_file() and p.suffix.lower() in {".mp3",".wav",".flac",".ogg",".m4a"}]

@mcp.tool()
def analyze_track(filename:str)->dict:
    """Analyze duration, estimated BPM, probable key, beat positions and 30-second energy sections."""
    p=safe_file(filename); y,sr=librosa.load(str(p),sr=22050,mono=True)
    tempo,beats=librosa.beat.beat_track(y=y,sr=sr,units="time"); tempo=float(np.asarray(tempo).reshape(-1)[0])
    chroma=librosa.feature.chroma_stft(y=y,sr=sr); keys=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
    rms=librosa.feature.rms(y=y)[0]; times=librosa.frames_to_time(np.arange(len(rms)),sr=sr)
    sections=[]
    for start in np.arange(0,len(y)/sr,30):
        mask=(times>=start)&(times<start+30)
        if mask.any(): sections.append({"start_seconds":round(float(start),1),"energy":round(float(np.mean(rms[mask])),4)})
    return {"filename":p.name,"duration_seconds":round(len(y)/sr,2),"bpm_estimate":round(tempo,2),"probable_key":keys[int(np.argmax(np.mean(chroma,axis=1)))],"beat_times_seconds":[round(float(x),3) for x in beats[:300]],"energy_by_30s":sections,"note":"Tempo and key are estimates; beatgrid and key should be audition-checked."}

@mcp.tool()
def create_dj_blend(track_a:str,track_b:str,output_name:str="Babe-Killa-Kompa-DJ-Mix.wav",transition_bars:int=16,sync_tempo:bool=True,normalize_loudness:bool=True)->dict:
    """Build a phrase-length DJ transition: tempo match, beat-aware cut, low-frequency EQ handoff, loudness-managed WAV and MP3 exports."""
    import subprocess
    from scipy.signal import butter, sosfiltfilt
    import pyloudnorm as pyln
    a=safe_file(track_a); b=safe_file(track_b)
    ya,sr=librosa.load(str(a),sr=44100,mono=False)
    yb,_=librosa.load(str(b),sr=44100,mono=False)
    if ya.ndim==1: ya=np.vstack([ya,ya])
    if yb.ndim==1: yb=np.vstack([yb,yb])
    def tempo_and_beats(y):
        mono=np.mean(y,axis=0)
        tempo,beats=librosa.beat.beat_track(y=mono,sr=sr,units="time")
        return float(np.asarray(tempo).reshape(-1)[0]),np.asarray(beats)
    ta,ba=tempo_and_beats(ya); tb,bb=tempo_and_beats(yb)
    rate=1.0
    if sync_tempo and ta>0 and tb>0:
        # Keep changes musical and modest; refuse extreme tempo shifts.
        candidates=[tb/2,tb,tb*2]
        target=min(candidates,key=lambda x:abs(x-ta))
        rate=target/ta
        if not .90<=rate<=1.10:
            raise ValueError(f"Tempo mismatch too large for a clean blend ({ta:.1f} vs {tb:.1f} BPM). Choose another track pair.")
        if abs(rate-1)>0.002:
            yb=librosa.effects.time_stretch(yb,rate=rate)
    # Use a 16/32-bar musical phrase rather than an arbitrary short fade.
    bpm=max(ta,1.0)
    bars=max(8,min(int(transition_bars),32))
    fade_seconds=bars*4*60/bpm
    n=min(int(fade_seconds*sr),ya.shape[1],yb.shape[1])
    if n<sr*8: raise ValueError("Not enough audio for a phrase-length transition.")
    # Start B on its first detected downbeat; align transition at A's final phrase.
    b_start=int(bb[0]*sr) if len(bb) else 0
    if b_start>0 and b_start+n<yb.shape[1]: yb=yb[:,b_start:]
    n=min(n,ya.shape[1],yb.shape[1])
    # EQ handoff: gradually remove bass from A and introduce B's bass.
    low_sos=butter(4,150,fs=sr,btype="lowpass",output="sos")
    high_sos=butter(4,150,fs=sr,btype="highpass",output="sos")
    a_tail=ya[:,-n:]; b_head=yb[:,:n]
    a_low=sosfiltfilt(low_sos,a_tail,axis=1); a_high=sosfiltfilt(high_sos,a_tail,axis=1)
    b_low=sosfiltfilt(low_sos,b_head,axis=1); b_high=sosfiltfilt(high_sos,b_head,axis=1)
    t=np.linspace(0,1,n)
    # Smooth constant-power blend, with a deliberate bass swap across the middle.
    a_gain=np.cos(t*np.pi/2); b_gain=np.sin(t*np.pi/2)
    bass_a=np.clip(1-t*1.35,0,1); bass_b=np.clip((t-.25)*1.35,0,1)
    transition=(a_high*a_gain+a_low*bass_a[None,:]*a_gain+
                b_high*b_gain+b_low*bass_b[None,:]*b_gain)
    mixed=np.concatenate([ya[:,:-n],transition,yb[:,n:]],axis=1)
    peak=float(np.max(np.abs(mixed)))
    if peak>.98: mixed*=.98/peak
    if normalize_loudness:
        meter=pyln.Meter(sr)
        loudness=meter.integrated_loudness(mixed.T)
        if np.isfinite(loudness):
            mixed=pyln.normalize.loudness(mixed.T,loudness,-14.0).T
            mixed=np.clip(mixed,-.98,.98)
    name=Path(output_name).name
    if not name.lower().endswith(".wav"): name=Path(name).stem+".wav"
    wav=DATA/name
    sf.write(str(wav),mixed.T,sr,subtype="PCM_24")
    mp3=DATA/(Path(name).stem+".mp3")
    encoded=subprocess.run(["ffmpeg","-y","-i",str(wav),"-codec:a","libmp3lame","-b:a","320k",str(mp3)],capture_output=True,text=True)
    if encoded.returncode!=0: raise RuntimeError("WAV created, but MP3 encoding failed: "+encoded.stderr[-500:])
    return {"wav_output":wav.name,"mp3_output":mp3.name,"duration_seconds":round(mixed.shape[1]/sr,2),"format":"WAV 24-bit master + MP3 320 kbps","track_a_bpm":round(ta,2),"track_b_bpm":round(tb,2),"tempo_rate_applied":round(rate,4),"transition_bars":bars,"transition_seconds":round(n/sr,2),"processing":["tempo matching with safe limits","phrase-length transition","150 Hz bass EQ handoff","-14 LUFS loudness normalization","MP3 320 kbps export"],"note":"Automated DJ-style blend. Listen-check beat alignment, phrasing and harmonic compatibility before publishing."}

app=FastAPI(title="Babe Killa DJ Audio Engine")
@app.get("/health")
def health(): return {"status":"ok","service":"babe-killa-dj-mcp"}

@app.post("/api/upload")
async def upload(file:UploadFile=File(...),authorization:str|None=Header(default=None)):
    auth(authorization)
    suffix=Path(file.filename or "").suffix.lower()
    if suffix not in {".mp3",".wav",".flac",".ogg",".m4a",".png",".jpg",".jpeg",".webp"}: raise HTTPException(400,"Unsupported media format.")
    name=Path(file.filename).name
    if not name or name in {".",".."}: raise HTTPException(400,"Invalid filename.")
    dest=DATA/name
    data=await file.read()
    if len(data)>200*1024*1024: raise HTTPException(413,"Maximum file size is 200 MB.")
    dest.write_bytes(data)
    return {"name":name,"bytes":len(data),"temporary_storage":True}

@app.get("/api/download/{filename}")
def download(filename:str,authorization:str|None=Header(default=None)):
    auth(authorization)
    return FileResponse(safe_file(filename),filename=Path(filename).name)

@app.get("/api/media-info/{filename}")
def media_info(filename: str, authorization: str | None = Header(default=None)):
    """Inspect a studio asset or rendered MP4 without transcoding it."""
    import json
    import subprocess

    auth(authorization)
    if Path(filename).name != filename:
        raise HTTPException(400, "Invalid filename.")
    try:
        path = safe_file(filename)
    except ValueError:
        raise HTTPException(404, "Media file not found.") from None
    command = [
        "ffprobe", "-v", "error", "-protocol_whitelist", "file",
        "-format_whitelist", "mov,mp3,wav,flac,ogg,png_pipe,jpeg_pipe,webp_pipe",
        "-show_entries", "format=duration,size,format_name:stream=codec_type,codec_name,width,height,sample_rate,channels,avg_frame_rate",
        "-of", "json", str(path),
    ]
    try:
        result = subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                                check=True, timeout=12)
        info = json.loads(result.stdout)
    except subprocess.TimeoutExpired:
        raise HTTPException(504, "Media inspection timed out.") from None
    except (subprocess.CalledProcessError, ValueError):
        raise HTTPException(422, "Unreadable or unsupported media.") from None
    except OSError:
        raise HTTPException(503, "Media inspection unavailable.") from None
    if not info.get("streams"):
        raise HTTPException(422, "No media streams found.")
    return {"name": filename, "format": info.get("format", {}), "streams": info["streams"]}

@app.post("/api/create-video")
def create_video(payload: dict, authorization: str | None = Header(default=None)):
    """Create a private 1080p music video from uploaded audio and artwork using FFmpeg."""
    import subprocess
    auth(authorization)
    audio=safe_file(str(payload.get("audio","")))
    artwork=safe_file(str(payload.get("artwork","")))
    if audio.suffix.lower() not in {".mp3",".wav",".flac",".ogg",".m4a"}:
        raise HTTPException(400,"Unsupported audio file.")
    if artwork.suffix.lower() not in {".png",".jpg",".jpeg",".webp"}:
        raise HTTPException(400,"Artwork must be PNG, JPG or WEBP.")
    title=str(payload.get("title","BABE KILLA")).strip()[:80]
    subtitle=str(payload.get("subtitle","ON THE MIX!")).strip()[:100]
    out_name=Path(str(payload.get("output","Babe-Killa-Video.mp4"))).name
    if not out_name.lower().endswith(".mp4"): out_name=Path(out_name).stem+".mp4"
    output=DATA/out_name
    # Animated slow zoom on the still artwork, clean title overlays, 1080p H.264/AAC.
    safe_title=title.replace("\\","\\\\").replace(":","\\:").replace("'","\\\\'").replace("%","\\\\%")
    safe_sub=subtitle.replace("\\","\\\\").replace(":","\\:").replace("'","\\\\'").replace("%","\\\\%")
    vf=("scale=1920:1080:force_original_aspect_ratio=increase,"
        "crop=1920:1080,zoompan=z='min(zoom+0.00015,1.08)':d=1:s=1920x1080:fps=30,"
        "drawtext=font='DejaVu Sans':text='"+safe_title+"':fontcolor=white:fontsize=78:"
        "borderw=4:bordercolor=black@0.65:x=(w-text_w)/2:y=h*0.72,"
        "drawtext=font='DejaVu Sans':text='"+safe_sub+"':fontcolor=0xFFC86B:fontsize=44:"
        "borderw=3:bordercolor=black@0.7:x=(w-text_w)/2:y=h*0.84,format=yuv420p")
    cmd=["ffmpeg","-y","-loop","1","-i",str(artwork),"-i",str(audio),"-vf",vf,
         "-c:v","libx264","-preset","veryfast","-tune","stillimage","-r","30",
         "-c:a","aac","-b:a","256k","-af","loudnorm=I=-14:TP=-1.5:LRA=11",
         "-shortest","-movflags","+faststart",str(output)]
    run=subprocess.run(cmd,capture_output=True,text=True,timeout=1800)
    if run.returncode:
        raise HTTPException(500,"FFmpeg video render failed: "+run.stderr[-1200:])
    return {"video":output.name,"bytes":output.stat().st_size,"resolution":"1920x1080","fps":30,
            "audio":"AAC 256 kbps, loudness normalized","private":True,
            "download":"/api/download/"+output.name}

@app.middleware("http")
async def protect_mcp(request,call_next):
    if request.url.path.startswith("/mcp"):
        auth(request.headers.get("authorization"))
    return await call_next(request)

app.mount("/mcp",mcp.http_app())
