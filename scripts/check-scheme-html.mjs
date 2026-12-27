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
for (const page of ["about", "privacy-policy", "editorial-policy", "contact", "disclaimer", "terms-of-use"]) {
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

const ads = readFileSync("public/ads.txt", "utf8").trim();
assert.match(ads, /^google\.com, pub-\d{16}, DIRECT, f08c47fec0942fa0$/);
const publisher = ads.split(", ")[1];
for (const page of ["index", "pa"]) {
  const html = read(page);
  assert.equal(meta(html.split("</head>")[0], "google-adsense-account"), "ca-" + publisher);
  const adScripts = (html.match(/<script\b[^>]*>/gi) ?? []).filter(tag => tag.includes("adsbygoogle.js"));
  assert.equal(adScripts.length, 1, page + " needs one AdSense script");
  const [script] = adScripts;
  assert(html.split("</head>")[0].includes(script), page + " needs AdSense in head");
  assert(script.includes('src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-' + publisher + '"'));
  assert.match(script, /\sasync(?:=""|\s|>)/i);
  assert.match(script, /\scrossorigin="anonymous"/i);
  for (const link of ["/terms-of-use", "/privacy-policy#advertising", "/privacy-policy#advertising-pa"]) {
    assert(html.includes('href="' + link + '"'), page + " missing " + link);
  }
}
for (const anchor of ["advertising", "advertising-pa"]) {
  assert(read("privacy-policy").includes('id="' + anchor + '"'));
}
