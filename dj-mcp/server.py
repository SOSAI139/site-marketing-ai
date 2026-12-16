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
    if DATA not in p.parents or not p.is_file(): raise ValueError("Audio file not found.")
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
def create_dj_blend(track_a:str,track_b:str,output_name:str="Babe-Killa-DJ-Blend.wav",crossfade_seconds:float=12.0,sync_tempo:bool=True)->dict:
    """Create a two-track tempo-adjusted blend and export a 24-bit WAV master."""
    a=safe_file(track_a); b=safe_file(track_b)
    ya,sr=librosa.load(str(a),sr=44100,mono=False); yb,_=librosa.load(str(b),sr=44100,mono=False)
    if ya.ndim==1: ya=np.vstack([ya,ya])
    if yb.ndim==1: yb=np.vstack([yb,yb])
    def gettempo(y):
        t,_=librosa.beat.beat_track(y=np.mean(y,axis=0),sr=sr); return float(np.asarray(t).reshape(-1)[0])
    ta,tb=gettempo(ya),gettempo(yb); rate=1.0
    if sync_tempo and ta>0 and tb>0:
        rate=ta/tb
        if not .88<=rate<=1.14: raise ValueError(f"Tempo difference too large ({rate:.3f}x); blend stopped to avoid excessive stretching.")
        yb=librosa.effects.time_stretch(yb,rate=rate)
    n=min(int(crossfade_seconds*sr),ya.shape[1],yb.shape[1])
    if n<sr: raise ValueError("Tracks too short for requested crossfade.")
    theta=np.linspace(0,np.pi/2,n); mixed=np.concatenate([ya[:,:-n],ya[:,-n:]*np.cos(theta)+yb[:,:n]*np.sin(theta),yb[:,n:]],axis=1)
    peak=np.max(np.abs(mixed))
    if peak>.98: mixed*=.98/peak
    name=Path(output_name).name
    if not name.lower().endswith(".wav"): name+=".wav"
    sf.write(str(DATA/name),mixed.T,sr,subtype="PCM_24")
    return {"output":name,"duration_seconds":round(mixed.shape[1]/sr,2),"format":"WAV 24-bit / 44.1 kHz","track_a_bpm":round(ta,2),"track_b_bpm":round(tb,2),"tempo_rate_applied":round(rate,4),"note":"Automatic tempo-adjusted equal-power blend; no manual beatgrid, scratch or stem separation."}

app=FastAPI(title="Babe Killa DJ Audio Engine")
@app.get("/health")
def health(): return {"status":"ok","service":"babe-killa-dj-mcp"}

@app.post("/api/upload")
async def upload(file:UploadFile=File(...),authorization:str|None=Header(default=None)):
    auth(authorization)
    suffix=Path(file.filename or "").suffix.lower()
    if suffix not in {".mp3",".wav",".flac",".ogg",".m4a"}: raise HTTPException(400,"Unsupported audio format.")
    name=Path(file.filename).name
    dest=DATA/name
    data=await file.read()
    if len(data)>200*1024*1024: raise HTTPException(413,"Maximum file size is 200 MB.")
    dest.write_bytes(data)
    return {"name":name,"bytes":len(data),"temporary_storage":True}

@app.get("/api/download/{filename}")
def download(filename:str,authorization:str|None=Header(default=None)):
    auth(authorization)
    return FileResponse(safe_file(filename),filename=Path(filename).name)

@app.middleware("http")
async def protect_mcp(request,call_next):
    if request.url.path.startswith("/mcp"):
        auth(request.headers.get("authorization"))
    return await call_next(request)

app.mount("/mcp",mcp.http_app())
