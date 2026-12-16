# Open-source modernization plan — Babe Killa / site-marketing-ai

Status: planning branch only. No production files changed.
Branch: modernisation/open-source-wow
Base: main

## Guardrails
- Keep all work on this branch until review and explicit approval.
- Do not replace the existing global stylesheet, site navigation, language system, consent script, footer, or YouTube player.
- Preserve existing URLs, canonical tags, sitemap entries, media embeds, vinyl identity, and FR/EN/ES content requirements.
- Add one dependency at a time; prefer small vanilla-JS enhancements where practical.
- Record each dependency version, upstream URL, exact license, and required attribution in THIRD-PARTY-NOTICES.md before shipping.

## First audit findings
- The repository is a static HTML/CSS/JavaScript site (GitHub repository language: HTML).
- Existing shared assets include style.css and site.js.
- Babe Killa TV is implemented in dj.html with a single YouTube player, queue, consent-aware playback, album playlists, and track-list presentation.
- The homepage includes bilingual content handling and structured data.
- Repository metadata does not declare a license (GitHub API reports license: null). Confirm ownership and choose a license before presenting this repository itself as open source.

## Candidate integrations — pending per-version license and compatibility verification
- Swiper (MIT): optional editorial/music carousels; only if keyboard and touch behavior are tested.
- Fuse.js (Apache-2.0): client-side article/artist search.
- PhotoSwipe (MIT): accessible image galleries where needed.
- Lucide (ISC): consistent iconography; preserve text labels and accessible names.
- Lighthouse (Apache-2.0): audit tooling, not a runtime dependency.
- DOMPurify (Apache-2.0 OR MPL-2.0): only if untrusted HTML must be rendered; prefer textContent for plain text.

## Test gates
1. Compare the branch against main and review every changed file.
2. Validate every existing page URL and canonical.
3. Test language switching and FR/EN/ES coverage where applicable.
4. Test cookie consent once, YouTube consent, player selection, playlist continuation, and external YouTube fallback.
5. Test footer, vinyl visuals, mobile navigation, keyboard focus, and reduced-motion behavior.
6. Run Lighthouse and verify no new console errors or broken assets.
7. Merge/deploy only after review and approval.
