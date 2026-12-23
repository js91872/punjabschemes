import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const read = path => readFileSync(path, "utf8");
const help = JSON.parse(read("src/lib/scheme-help.json"));

// The data modules are self-contained. Use the project's compiler on Node 20.
async function data(name) {
  const path = "../src/lib/" + name + ".ts";
  if (process.features.typescript) return import(path);
  const ts = require("typescript");
  const js = ts.transpileModule(read("src/lib/" + name + ".ts"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 }
  }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
}
const { schemes } = await data("schemes");
const { schemeGuides } = await data("scheme-guides");
const { schemeDeepDives } = await data("scheme-deep-dives");
const { punjabiSchemes } = await data("punjabi-schemes");
const { schemeSeo } = await data("scheme-seo");

function strings(value) {
  if (typeof value === "string") return [value.trim().replace(/\s+/g, " ")];
  return Object.values(value ?? {}).flatMap(strings);
}
const pages = [];
for (const s of schemes) {
  const k = s.slug, p = punjabiSchemes[k], h = help[k];
  assert(p && h && schemeGuides[k] && schemeDeepDives[k] && schemeSeo[k], k);
  assert(h.related !== k && punjabiSchemes[h.related] && schemes.some(x => x.slug === h.related), k);
  assert(schemeSeo[k].title.length <= 62 && p.seoTitle.length <= 80, k);
  for (const lang of ["en", "pa"]) {
    assert(h[lang].length && h[lang].every(x => x.title && x.body.length), k);
    const body = lang === "en"
      ? [s.summary,s.beneficiaries,s.fee,s.documents,s.applicationMethods,s.importantNote,schemeGuides[k],schemeDeepDives[k]]
      : [p.summary,p.beneficiaries,p.benefitDetails,p.eligibilityChecklist,p.documents,p.applicationMethods,p.practicalTips,p.currentStatus,p.deepDiveHeading,p.deepDive,p.faqs];
    pages.push({ key: lang + "/" + k, segments: new Set(strings([...body,h[lang]])) });
  }
}
const freq = new Map();
for (const page of pages) for (const s of page.segments) freq.set(s,(freq.get(s) ?? 0)+1);
const counts = {};
for (const { key, segments } of pages) {
  const unique = [...segments].filter(s => freq.get(s) === 1).join(" ");
  counts[key] = unique.split(/\s+/u).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  console.log(key,counts[key]);
}
const pension = "old-age-pension-punjab";
for (const s of [schemes.find(s=>s.slug===pension),punjabiSchemes[pension]]) {
  for (const term of ["₹1,500","58","65","₹60,000"]) assert(s.summary.includes(term), term);
}
assert(!read("src/app/schemes/[slug]/page.tsx").includes("getApplicationGuide"));
for (const [key, count] of Object.entries(counts)) {
  assert(count >= 1200, key + " has only " + count + " scheme-specific words");
}
