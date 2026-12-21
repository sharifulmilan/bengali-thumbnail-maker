"use strict";
/* Headless tests for the pure logic inside docs/index.html.
   Run: node tests/test_thumbnail.js */
const fs = require("fs");
const path = require("path");
const assert = require("assert");

const html = fs.readFileSync(path.join(__dirname, "..", "docs", "index.html"), "utf8");
const start = html.indexOf("/*PURE-START*/");
const end = html.indexOf("/*PURE-END*/");
assert(start >= 0 && end > start, "pure-logic markers present");
const pure = html.slice(start, end);
const mod = { exports: {} };
new Function("module", "exports", pure)(mod, mod.exports);
const T = mod.exports;

let passed = 0;
function ok(name, fn) { fn(); passed++; console.log("ok - " + name); }

/* Fake measurer: 0.6em average char width */
const measureAt = (s, size) => s.length * size * 0.6;

ok("templates: 5 brand templates, unique ids, required fields", () => {
  assert.strictEqual(T.TEMPLATES.length, 5);
  const ids = T.TEMPLATES.map(t => t.id);
  assert.strictEqual(new Set(ids).size, 5);
  ["explainer-navy","shariful-cream","islamic-teal","sunset-amber","emerald-neon"]
    .forEach(id => assert(ids.includes(id), id));
  T.TEMPLATES.forEach(t => {
    ["bg","text","accent","accent2","sub","kickerBg","footer","footerDefault","headlineFont","pattern"]
      .forEach(k => assert(t[k], t.id + "." + k));
    assert.strictEqual(t.bg.length, 3);
  });
  assert.strictEqual(T.getTemplate("nope").id, "explainer-navy");
  assert.strictEqual(T.getTemplate("islamic-teal").pattern, "arch");
});

ok("presets: original hooks load with valid template + highlight inside headline", () => {
  assert(T.PRESETS.length >= 5);
  T.PRESETS.forEach(p => {
    assert(T.TEMPLATES.some(t => t.id === p.template), p.label);
    assert(p.headline.includes(p.highlight), p.label);
  });
});

ok("wrapText: greedy wrap, newlines, long word stays own line", () => {
  const m = s => s.length * 10;
  assert.deepStrictEqual(T.wrapText("aa bb cc", 50, m), ["aa bb", "cc"]);
  assert.deepStrictEqual(T.wrapText("aa bb\ncc dd", 100, m), ["aa bb", "cc dd"]);
  assert.deepStrictEqual(T.wrapText("supercalifragilistic ok", 50, m),
    ["supercalifragilistic", "ok"]);
  assert.deepStrictEqual(T.wrapText("   ", 50, m), []);
});

ok("fitFontSize: shrinks long Bengali headline to fit box", () => {
  const fit = T.fitFontSize({
    text: "বাংলাদেশের সবচেয়ে উঁচু জায়গা কোনটা জানেন কি",
    maxWidth: 918, maxHeight: 620, baseSize: 150, minSize: 44,
    measureAtSize: measureAt
  });
  assert(fit.size < 150, "shrunk from base");
  assert(fit.size >= 44);
  fit.lines.forEach(l => assert(measureAt(l, fit.size) <= 918, "line fits width"));
  assert(fit.lines.length * fit.lineHeight <= 620, "block fits height");
});

ok("fitFontSize: short hook keeps base size", () => {
  const fit = T.fitFontSize({
    text: "মাত্র ১৭৮ মিটার!", maxWidth: 918, maxHeight: 620,
    baseSize: 150, minSize: 44, measureAtSize: measureAt
  });
  assert.strictEqual(fit.size, 150);
});

ok("splitHighlight: segments, missing phrase, empty highlight", () => {
  assert.deepStrictEqual(T.splitHighlight("মাত্র ১৭৮ মিটার!", "১৭৮ মিটার"), [
    { text: "মাত্র ", highlighted: false },
    { text: "১৭৮ মিটার", highlighted: true },
    { text: "!", highlighted: false }
  ]);
  assert.deepStrictEqual(T.splitHighlight("হুক", "নেই"),
    [{ text: "হুক", highlighted: false }]);
  assert.deepStrictEqual(T.splitHighlight("হুক", ""),
    [{ text: "হুক", highlighted: false }]);
});

ok("readabilityHint: word counts and levels", () => {
  assert.strictEqual(T.countWords("মাত্র ১৭৮ মিটার!"), 3);
  assert.strictEqual(T.readabilityHint("মাত্র ১৭৮ মিটার!").level, "ideal");
  assert.strictEqual(T.readabilityHint("এক দুই তিন চার পাঁচ ছয় সাত").level, "ok");
  assert.strictEqual(T.readabilityHint("এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ").level, "long");
  assert.strictEqual(T.readabilityHint("").level, "empty");
});

ok("zonesFor: portrait + square zones never overlap, safe areas reserved", () => {
  [[1080, 1920], [1080, 1080]].forEach(([W, H]) => {
    const z = T.zonesFor(W, H);
    const order = [z.kicker, z.icon, z.headline, z.sub, z.footer];
    for (let i = 0; i < order.length - 1; i++) {
      assert(order[i].y + order[i].h <= order[i + 1].y,
        W + "x" + H + " zone " + i + " overlaps next");
    }
    assert(z.kicker.y >= z.safeTop, "kicker below top safe zone");
    assert(z.footer.y + z.footer.h <= H - z.safeBottom + 1, "footer above bottom safe zone");
    assert(z.headline.h > 200, "headline zone has room");
    order.forEach(r => assert(r.x >= 0 && r.x + r.w <= W, "zone inside canvas"));
  });
});

ok("pickRandomTemplate: never returns current", () => {
  for (let i = 0; i < 50; i++) {
    assert.notStrictEqual(T.pickRandomTemplate("explainer-navy"), "explainer-navy");
  }
  assert.strictEqual(T.pickRandomTemplate("explainer-navy", () => 0), "shariful-cream");
});

ok("fontAt: size substituted", () => {
  assert(T.fontAt("800 {s}px sans-serif", 149.6).includes("150px"));
});

console.log("\n" + passed + " tests passed");
