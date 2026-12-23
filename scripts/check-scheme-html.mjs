import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const read = path => readFileSync(".next/server/app/" + path + ".html", "utf8");
const help = JSON.parse(readFileSync("src/lib/scheme-help.json", "utf8"));
function meta(html, property) {
  const tag = html.match(/<meta [^>]+>/g)?.find(t => t.includes('="' + property + '"'));
  const result = tag?.match(/content="([^"]+)"/)?.[1];
  assert(result, "Missing " + property);
  return result;
}
for (const page of ["about", "privacy-policy", "editorial-policy", "contact", "disclaimer"]) {
  const html = read(page);
  assert.equal(new URL(meta(html,"og:url")).pathname, "/" + page);
  assert.equal(meta(html,"og:title"), meta(html,"twitter:title"));
  assert.equal(meta(html,"og:description"), meta(html,"twitter:description"));
}
for (const [slug, item] of Object.entries(help)) {
  for (const locale of ["", "pa/"]) {
    const page = locale + "schemes/" + slug;
    const html = read(page);
    const article = html.match(/<article\b[^>]*>([\s\S]*)<\/article>/)?.[1];
    assert(article?.includes('id="practical-help"'), page);
    assert(article.includes('href="/' + locale + 'schemes/' + item.related + '"'), page);
    assert.equal(meta(html,"twitter:title"), meta(html,"og:title"), page);
    assert.equal(meta(html,"twitter:description"), meta(html,"og:description"), page);
    assert.equal(new URL(meta(html,"og:url")).pathname, "/" + page);
    if (slug === "old-age-pension-punjab") {
      for (const value of ["₹1,500","₹60,000","2026-12-23","myscheme.gov.in"]) assert(article.includes(value),value);
    }
  }
}
console.log("Verified bilingual scheme pages and information page metadata in the production build.");
