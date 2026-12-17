#!/usr/bin/env python3
"""Babe Killa zero-cost pilot assembler. Requires ffmpeg/ffprobe, licensed clips and narration."""
import argparse
import json
import subprocess
import tempfile
from pathlib import Path

def run(*cmd):
    subprocess.run(list(map(str, cmd)), check=True)

def probe_seconds(path):
    result = subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=noprint_wrappers=1:nokey=1",str(path)],text=True)
    return float(result.strip())

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--manifest",required=True,help="JSON list: file, source_url, license, license_url")
    ap.add_argument("--narration",required=True,help="Female French voiceover WAV/MP3")
    ap.add_argument("--output",default="babe-killa-suno-pilote.mp4")
    args=ap.parse_args()
    manifest=Path(args.manifest).resolve()
    entries=json.loads(manifest.read_text(encoding="utf-8"))
    if len(entries)!=5: raise SystemExit("Expected five licensed video clips.")
    clips=[]
    for i,item in enumerate(entries):
        if not all(item.get(k) for k in ("file","source_url","license","license_url")):
            raise SystemExit(f"Clip {i+1}: missing licensing metadata.")
        p=(manifest.parent/item["file"]).resolve()
        if not p.is_file() or p.suffix.lower() not in (".mp4",".mov",".mkv",".webm"):
            raise SystemExit(f"Missing video clip: {p}")
        clips.append(p)
    voice=Path(args.narration).resolve()
    if not voice.is_file(): raise SystemExit("Narration file missing.")
    duration=probe_seconds(voice)
    if not 15<=duration<=55: raise SystemExit(f"Voice duration {duration:.1f}s; expected 15–55s pilot.")
    with tempfile.TemporaryDirectory() as temp:
        temp=Path(temp)
        segments=[]
        for i,clip in enumerate(clips):
            # Divide runtime evenly; each clip must be long enough.
            length=duration/5
            if probe_seconds(clip)<length: raise SystemExit(f"Clip {i+1} is shorter than {length:.1f}s.")
            segment=temp/f"clip{i}.mp4"
            run("ffmpeg","-y","-i",clip,"-t",f"{length:.3f}","-vf",
                "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=25,format=yuv420p",
                "-an","-c:v","libx264","-preset","veryfast","-crf","23",segment)
            segments.append(segment)
        listing=temp/"clips.txt"
        listing.write_text("".join("file '"+str(p).replace("'","'\\''")+"'\n" for p in segments))
        joined=temp/"joined.mp4"
        run("ffmpeg","-y","-f","concat","-safe","0","-i",listing,"-c","copy",joined)
        run("ffmpeg","-y","-i",joined,"-i",voice,"-map","0:v:0","-map","1:a:0",
            "-c:v","copy","-c:a","aac","-b:a","192k","-af","loudnorm=I=-16:TP=-1.5:LRA=11",
            "-shortest","-movflags","+faststart",args.output)
    print(f"Created {args.output} ({duration:.1f}s). Review audio, rights, and imagery before publishing.")

if __name__=="__main__": main()
