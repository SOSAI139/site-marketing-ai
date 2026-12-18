# Babe Killa Video Studio

Existing Render Docker service already includes FFmpeg. The FastAPI server exposes authenticated `/api/upload`, `/api/create-video`, and `/api/download/{filename}` endpoints. Audio and artwork must first be uploaded with `Authorization: Bearer <DJ_API_TOKEN>`. The video endpoint accepts JSON with `audio`, `artwork`, `title`, `subtitle`, `output` and produces an MP4. Never commit the token or expose it in a public GitHub Pages client.

## Video pipeline

1. Upload an MP3/WAV and PNG/JPG/WebP to the private API.
2. POST `/api/create-video` with the uploaded filenames.
3. Download the resulting MP4 using the same authorization header.

## Open-source components

- FFmpeg (already installed in Docker): video rendering, audio normalization and encoding.
- OpenReel: https://github.com/Augani/openreel-video (candidate browser editor; not installed).
- brainCUT: https://github.com/swimmingbrain/braincut (candidate browser editor; not installed).

These browser editors are separate applications and must be evaluated before integration. The existing Render instance is a Python API, not a browser editor. Do not overwrite its Dockerfile or server routes with an unrelated editor. GitHub Pages is public hosting and cannot safely store DJ_API_TOKEN. Do not modify babekilla.com.

## Verification

Check Render deploy status, `/health`, upload a permitted test image/audio, create a short video, and verify the downloaded MP4 before calling the integration complete.
