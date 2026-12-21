# Changelog

All notable changes to Bengali Thumbnail Maker are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.0] - 2026-12-21

### Changed
- Premium redesign of the exported thumbnail canvas: layered
  multi-stop gradients, dual radial glows, diagonal light sweep,
  fine deterministic grain, vignette and corner ornaments replace
  the flat background and uniform dot grid.
- Per-template motifs: map contour lines + glowing pin (Explainer
  Navy), thin double border frame (Shariful Cream), ornate arch +
  geometric star lattice (Islamic Teal), sun disc + rays (Sunset
  Amber), neon grid horizon (Emerald Neon).
- Glass headline panel hugging the headline block, gold-foil
  gradient highlight word, dark-glass kicker pill with glowing dot,
  icon in a double glowing ring, sub-line rules/diamonds, footer
  rule + diamond ornament, faint oversized Bengali watermark.
- Premium studio web UI: ambient glow, gold-gradient title, glass
  cards, template swatch cards, preset chips, sticky phone-frame
  preview, gold download buttons.
- Bengali footer text is no longer letter-spaced (spacing broke
  conjuncts); Latin brand footers keep letterspacing.
- Regenerated the three example sample PNGs in the new look.
- Tests extended to 14 (premium template fields, hexA/hasBengali,
  panelRect, grainPoints).

## [0.1.0] - 2026-12-21

### Added
- Real-time 1080×1920 canvas thumbnail maker in a single
  self-contained `docs/index.html` (GitHub Pages-ready, offline).
- 5 brand templates: Explainer Navy, Shariful Cream, Islamic Teal
  (arch frame), Sunset Amber, Emerald Neon — gradient, glow and
  pattern backgrounds drawn in canvas.
- Kicker pill, big emoji/icon, multiline headline with accent
  highlight word, sub-line, footer brand, size slider, alignment.
- Auto-fit headline sizing and strict non-overlapping text zones
  with Reel safe areas; safe-zone guides toggle (preview only).
- 6 original example hook presets, random template button,
  word-count readability hint (≤6-word hook guidance).
- PNG export at 1080×1920 and 1080×1080, generated in-browser.
- Node tests for wrapping, font fitting, highlight splitting,
  layout zones and templates.
