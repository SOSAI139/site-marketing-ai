import os, uuid, json, subprocess
from pathlib import Path
import numpy as np
import librosa, soundfile as sf
from fastmcp import FastMCP
from fastmcp.server.auth import StaticTokenVerifier
from starlette.responses import JSONResponse

DATA = Path(os.environ.get("DJ_DATA_DIR", "./data")).resolve()
DATA.mkdir(parents=True, exist_ok=True)
auth_token = os.environ.get("DJ_API_TOKEN")
if not auth_token:
    raise RuntimeError("DJ_API_TOKEN doit être configuré pour protéger le serveur MCP.")
auth = StaticTokenVerifier(tokens={auth_token: {"sub": "babe-killa-owner", "client_id": "babe-killa-chatgpt"}})
mcp = FastMCP("Babe Killa DJ Studio", auth=auth)

@mcp.custom_route("/health", methods=["GET"])
async def health_check(request):
    return JSONResponse({"status": "healthy", "service": "babe-killa-dj-mcp"})

def safe_file(name: str) -> Path:
    p = (DATA / name).resolve()
    if DATA not in p.parents or not p.is_file():
        raise ValueError("Fichier introuvable dans la bibliothèque audio autorisée.")
    return p

@mcp.tool()
def list_audio_files() -> list:
    """Liste les fichiers audio déposés dans la bibliothèque du studio."""
    return [{"name":p.name,"bytes":p.stat().st_size} for p in sorted(DATA.iterdir()) if p.is_file() and p.suffix.lower() in {".mp3",".wav",".flac",".ogg",".m4a"}]

@mcp.tool()
def analyze_track(filename: str) -> dict:
    """Analyse un morceau : durée, BPM estimé, tonalité probable, beats et structure énergétique."""
    p=safe_file(filename)
    y,sr=librosa.load(str(p),sr=22050,mono=True)
    tempo, beats=librosa.beat.beat_track(y=y,sr=sr,units="time")
    tempo=float(np.asarray(tempo).reshape(-1)[0])
    chroma=librosa.feature.chroma_stft(y=y,sr=sr)
    key_names=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
    profile=np.mean(chroma,axis=1)
    key=key_names[int(np.argmax(profile))]
    rms=librosa.feature.rms(y=y)[0]
    frame_times=librosa.frames_to_time(np.arange(len(rms)),sr=sr)
    sections=[]
    for start in np.arange(0,len(y)/sr,30):
        mask=(frame_times>=start)&(frame_times<start+30)
        if mask.any(): sections.append({"start_seconds":round(float(start),1),"energy":round(float(np.mean(rms[mask])),4)})
    return {"filename":p.name,"duration_seconds":round(len(y)/sr,2),"bpm_estimate":round(tempo,2),"probable_key":key,"beat_times_seconds":[round(float(x),3) for x in beats[:300]],"energy_by_30s":sections,"note":"BPM et tonalité sont des estimations automatiques à confirmer à l'écoute."}

@mcp.tool()
def create_dj_blend(track_a: str, track_b: str, output_name: str="Babe-Killa-DJ-Blend.wav", crossfade_seconds: float=12.0, sync_tempo: bool=True) -> dict:
    """Crée un blend audio à partir de deux fichiers du studio, avec alignement de tempo estimé et fondu DJ. Exporte WAV 44,1 kHz stéréo."""
    a=safe_file(track_a); b=safe_file(track_b)
    ya,sr=librosa.load(str(a),sr=44100,mono=False)
    yb,sr=librosa.load(str(b),sr=44100,mono=False)
    if ya.ndim==1: ya=np.vstack([ya,ya])
    if yb.ndim==1: yb=np.vstack([yb,yb])
    def tempo(y):
        mono=np.mean(y,axis=0)
        t,_=librosa.beat.beat_track(y=mono,sr=sr)
        return float(np.asarray(t).reshape(-1)[0])
    ta,tb=tempo(ya),tempo(yb)
    rate=1.0
    if sync_tempo and ta>0 and tb>0:
        rate=ta/tb
        if not 0.88<=rate<=1.14: raise ValueError(f"Ecart de tempo trop grand ({rate:.3f}x). Blend annulé pour éviter une déformation excessive.")
        yb=librosa.effects.time_stretch(yb,rate=rate)
    n=min(int(crossfade_seconds*sr),ya.shape[1],yb.shape[1])
    if n<sr: raise ValueError("Les pistes sont trop courtes pour ce fondu.")
    # Join at the end of A and beginning of B with equal-power curves.
    theta=np.linspace(0,np.pi/2,n)
    fade_a=np.cos(theta); fade_b=np.sin(theta)
    mixed=np.concatenate([ya[:,:-n],ya[:,-n:]*fade_a+yb[:,:n]*fade_b,yb[:,n:]],axis=1)
    peak=np.max(np.abs(mixed))
    if peak>0.98: mixed=mixed*(0.98/peak)
    out_name=Path(output_name).name
    if Path(out_name).suffix.lower() not in {".wav"}: out_name += ".wav"
    out=DATA/out_name
    sf.write(str(out),mixed.T,sr,subtype="PCM_24")
    return {"output":out.name,"duration_seconds":round(mixed.shape[1]/sr,2),"format":"WAV 24-bit / 44.1 kHz","track_a_bpm":round(ta,2),"track_b_bpm":round(tb,2),"tempo_rate_applied":round(rate,4),"note":"Blend automatique avec time-stretch modéré et fondu equal-power. Ce n'est pas encore un mix manuel multi-cue avec scratch ou séparation de stems."}

if __name__ == "__main__":
    mcp.run(transport="http",host="0.0.0.0",port=int(os.environ.get("PORT", "8000")))
