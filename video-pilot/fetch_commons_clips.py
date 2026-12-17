#!/usr/bin/env python3
"""Fetch five reusable video clips from Wikimedia Commons, with attribution metadata.
No API key, subscription, or paid service. Review licenses before publishing.
Usage: python video-pilot/fetch_commons_clips.py --output-dir video-pilot/media
"""
import argparse
import html
import json
import re
import subprocess
import urllib.parse
import urllib.request
from pathlib import Path

API = "https://commons.wikimedia.org/w/api.php"
SEARCHES = ["recording studio", "audio mixing console", "music producer studio",
            "microphone recording", "musician studio"]
USER_AGENT = "BabeKillaVideoPilot/0.1 (educational media licensing; Wikimedia API)"
MAX_BYTES = 90 * 1024 * 1024

def api(params):
    url = API + "?" + urllib.parse.urlencode(dict(params, action="query", format="json"))
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.load(resp)

def clean(value):
    return re.sub(r"<[^>]*>", "", html.unescape(value or "")).strip()

def candidates(query):
    data = api({"generator": "search", "gsrsearch": 'intitle:"' + query + '" filetype:video',
                "gsrnamespace": 6, "gsrlimit": 35, "prop": "imageinfo",
                "iiprop": "url|size|extmetadata", "iiextmetadatafilter": "LicenseShortName|LicenseUrl|Artist|AttributionRequired|UsageTerms"})
    for page in data.get("query", {}).get("pages", {}).values():
        for info in page.get("imageinfo", []):
            yield page["title"], info

def duration(path):
    try:
        r = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
            "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
            text=True, timeout=15).strip()
        return float(r)
    except (OSError, ValueError, subprocess.CalledProcessError, subprocess.TimeoutExpired):
        return 0

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--output-dir", default="video-pilot/media")
    p.add_argument("--min-seconds", type=float, default=12)
    args = p.parse_args()
    folder = Path(args.output_dir)
    folder.mkdir(parents=True, exist_ok=True)
    manifest, seen = [], set()
    for term in SEARCHES:
        if len(manifest) == 5:
            break
        for title, info in candidates(term):
            # Search relevance is mandatory: do not accept unrelated historical films.
            if not any(word in title.casefold() for word in term.casefold().split() if len(word) > 4):
                continue
            if len(manifest) == 5:
                break
            url = info.get("url", "")
            ext = Path(urllib.parse.urlparse(url).path).suffix.lower()
            meta = info.get("extmetadata", {})
            license_name = clean(meta.get("LicenseShortName", {}).get("value", ""))
            license_url = clean(meta.get("LicenseUrl", {}).get("value", ""))
            # Conservative allowlist; still verify any attribution / share-alike conditions.
            if not (license_name in {"CC0", "Public domain", "CC BY 4.0", "CC BY-SA 4.0",
                                     "CC BY 3.0", "CC BY-SA 3.0"}):
                continue
            if not license_url and license_name != "Public domain":
                continue
            if ext not in {".webm", ".ogv", ".mp4", ".mov", ".mkv"} or title in seen:
                continue
            size = info.get("size", 0)
            if not 0 < size <= MAX_BYTES:
                continue
            target = folder / f"clip{len(manifest)+1}{ext}"
            try:
                request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
                with urllib.request.urlopen(request, timeout=60) as source, target.open("wb") as dest:
                    total = 0
                    while True:
                        chunk = source.read(1024 * 1024)
                        if not chunk:
                            break
                        total += len(chunk)
                        if total > MAX_BYTES:
                            raise ValueError("File exceeds size limit")
                        dest.write(chunk)
                if duration(target) < args.min_seconds:
                    target.unlink(missing_ok=True)
                    continue
            except (OSError, ValueError, TimeoutError):
                target.unlink(missing_ok=True)
                continue
            seen.add(title)
            manifest.append({
                "file": target.name,
                "source_url": "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(title.replace(" ", "_"), safe=":/()"),
                "license": license_name,
                "license_url": license_url or "https://commons.wikimedia.org/wiki/Commons:Licensing",
                "creator": clean(meta.get("Artist", {}).get("value", "")),
                "title": title,
                "download_url": url
            })
            print(f"Downloaded {len(manifest)}/5: {title} ({license_name})", flush=True)
    (folder / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    if len(manifest) != 5:
        raise SystemExit(f"Only {len(manifest)}/5 suitable clips found. Review manifest and broaden searches.")
    print("Ready: media/manifest.json. Review license terms and credits before publishing.")

if __name__ == "__main__":
    main()
