# Contributing

Thanks for helping Bengali creators make better thumbnails!

## Ground rules

- **Single file, zero dependencies.** The whole app is `docs/index.html`.
  No CDNs, no frameworks, no external fonts or images — it must keep
  working offline and on GitHub Pages.
- **Original work only.** Templates, presets and text must be your own.
  Do not copy other creators' thumbnails, branding or wording.
- **No overlapping text, ever.** Keep the zone layout in `zonesFor()`
  non-overlapping and keep Reel safe areas clear.
- **Bengali first.** UI text is Bengali + English; keep both.

## Making changes

1. Edit `docs/index.html`. Pure logic lives between the
   `/*PURE-START*/` and `/*PURE-END*/` markers — keep browser-only
   code outside that block so it stays testable headlessly.
2. Run the tests: `node tests/test_thumbnail.js`
3. Open `docs/index.html` in a browser and check every template at
   phone width, with a short hook and a long headline.
4. Update `CHANGELOG.md` under "Unreleased".

## Ideas welcome

New templates, better auto-fit, background photos, saved designs —
open an issue first for big changes so we can agree on the shape.
