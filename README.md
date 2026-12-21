# Bengali Thumbnail Maker

Premium real-time thumbnail maker for Bengali short-video creators: type a hook
headline, pick a brand template, and download a **1080×1920 PNG**
(9:16 Reel thumbnail / first frame) — or a 1080×1080 square. One
self-contained HTML file, no dependencies, works offline, no sign-up.

> **বাংলায়:** বাংলা শর্ট ভিডিওর থাম্বনেইল বানানোর টুল। হুক হেডলাইন লিখুন,
> টেমপ্লেট বাছুন, হাইলাইট শব্দে অ্যাকসেন্ট রঙ দিন, তারপর 1080×1920 PNG
> ডাউনলোড করুন। কোনো অ্যাপ বা সাইন-আপ লাগে না — ব্রাউজারেই চলে, অফলাইনেও।

**Live demo:** https://sharifulmilan.github.io/bengali-thumbnail-maker/
(GitHub Pages, `main` branch / `docs` folder)

Version 0.2.0 is a premium redesign (layered glow backgrounds, glass
headline panel, gold-foil highlight, per-template motifs, studio UI),
built from real Bengali explainer
production rules: the thumbnail is the first frame, the hook is big and
≤6 words, one word is highlighted, text zones never overlap, and Reel
safe areas (top UI, bottom caption/buttons) stay clear. Feedback and
contributions are welcome.

## Features

- **Live canvas preview** at full 1080×1920, re-rendered on every keystroke
- **Premium canvas (v0.2):** layered multi-stop gradients, dual radial
  glows, diagonal light sweep, fine grain, vignette, corner ornaments,
  oversized faint Bengali watermark, and a glass headline panel with
  accent tick — headline in extra-bold with the highlight word in a
  **gold-foil gradient**, glass kicker pill with glowing dot, icon in a
  double glowing ring, sub-line flanked by rules/diamonds, footer with
  rule + diamond ornament
- **5 brand templates**, each with its own motif drawn in canvas:
  1. **Explainer Navy** — deep navy + gold/cyan, faint map contour
     lines + glowing pin, footer বাংলা এক্সপ্লেইনার
  2. **Shariful Cream** — warm cream/ivory + deep green + gold, elegant
     thin double border frame, letterspaced serif `SHARIFUL MILAN`
  3. **Islamic Teal** — deep teal-black + ornate gold, arch frame with
     faint geometric star lattice
  4. **Sunset Amber** — plum-to-ember gradient, sun disc + rays
  5. **Emerald Neon** — deep green + neon mint, neon grid horizon
- **Premium studio UI (v0.2):** ambient navy glow, gold-gradient title,
  glass control cards, gradient template swatch cards, preset chips,
  sticky phone-frame preview, gold download buttons
- **Text controls:** kicker/eyebrow pill, big emoji/icon, multiline
  headline, highlight word/phrase in accent colour, sub-line, footer
  brand, headline size slider, centre/left alignment
- **Auto-fit headline:** long Bengali headlines shrink to fit their zone
  instead of overflowing; kicker / icon / headline / sub / footer zones
  are strictly non-overlapping by construction
- **Safe-zone guides** toggle showing Reel UI areas (preview only,
  never in the exported PNG)
- **Example hooks** one-tap presets (original): মাত্র ১৭৮ মিটার!,
  ফ্রিজ ঠান্ডা রাখে কীভাবে?, বাংলাদেশের সবচেয়ে উঁচু জায়গা?, and more
- **Readability hint:** word/character count, ≤6-word hook guidance
- **Export:** PNG 1080×1920 and PNG 1080×1080, generated in-browser
- **Random template** button for quick variant tries

## Usage

Open the live demo, or open `docs/index.html` in any browser (works
offline). Then:

1. Pick a template (or tap an example hook).
2. Type your kicker, headline, highlight word, sub-line and footer.
3. Check the safe-zone guides if you like.
4. Download the PNG and set it as your Reel cover / first frame.

## Tests

Pure logic (text wrapping, font fitting, highlight splitting, layout
zones, templates) is tested headlessly with Node:

```
node tests/test_thumbnail.js
```

## Roadmap

- Background photo upload with dark overlay
- More templates (kids' clay style, map-poster style)
- Saved designs in the browser (localStorage)
- Batch variants: same hook, all templates, one zip
- Android APK wrapper (offline, like the Bengali Explainer Toolkit app)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues and pull requests are
welcome; please keep the single-file, zero-dependency rule.

## Licence

MIT — see [LICENSE](LICENSE). © 2026 Shariful Milan.
