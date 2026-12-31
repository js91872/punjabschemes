import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

const title = "ਪੰਜਾਬ ਸਖੀ ਯੋਜਨਾ ਆਨਲਾਈਨ ਰਜਿਸਟ੍ਰੇਸ਼ਨ 2026";
const description = "ਮਹਿਲਾ ਸਤਿਕਾਰ ਸਖੀ ਬਣਨ ਲਈ ਕਿੱਥੇ ਪੁੱਛੀਏ? ਜਾਣੋ ਪ੍ਰਤੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ₹300 ਦੇ ਮਿਹਨਤਾਨੇ ਅਤੇ ₹1,000 ਜਾਂ ₹1,500 ਦੀ ਮਹੀਨਾਵਾਰ ਸਹਾਇਤਾ ਲਈ ਅਰਜ਼ੀ ਬਾਰੇ।";
const url = siteConfig.url + "/pa/guides/punjab-sakhi-yojana-online-registration";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url, languages: {
    "en-IN": "/guides/punjab-sakhi-yojana-online-registration", "pa-IN": "/pa/guides/punjab-sakhi-yojana-online-registration", "x-default": "/guides/punjab-sakhi-yojana-online-registration",
  } },
  openGraph: { type: "article", title, description, url, locale: "pa_IN", images: ["/images/guides/punjab-sakhi-yojana-online-registration.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/guides/punjab-sakhi-yojana-online-registration.webp"] },
};

export default function SakhiGuide() {
  const article = {
    "@context": "https://schema.org", "@type": "Article", headline: title, description,
    inLanguage: "pa-IN", mainEntityOfPage: url, datePublished: "2026-12-20",
    image: siteConfig.url + "/images/guides/punjab-sakhi-yojana-online-registration.webp",
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
  return (
    <article className="container section narrow" lang="pa">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      <Link className="text-link" href="/guides/punjab-sakhi-yojana-online-registration" lang="en">Read in English →</Link>
      <h1>{title}</h1>
      <p className="lead">20 ਦਸੰਬਰ 2026 ਤੱਕ ਸਾਨੂੰ ਨਵੀਆਂ ਮਹਿਲਾ ਸਤਿਕਾਰ ਸਖੀਆਂ ਦੀ ਚੋਣ ਲਈ ਪੂਰੇ ਪੰਜਾਬ ਵਾਸਤੇ ਕਿਸੇ ਇੱਕ ਸਰਕਾਰੀ ਆਨਲਾਈਨ ਫਾਰਮ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋਈ। ਜੇ ਤੁਸੀਂ ਆਪਣੇ ਪਿੰਡ ਜਾਂ ਵਾਰਡ ਵਿੱਚ ਹੋਰ ਔਰਤਾਂ ਦੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਰਵਾਉਣੀ ਚਾਹੁੰਦੇ ਹੋ ਤਾਂ ਪਹਿਲਾਂ ਪਤਾ ਕਰੋ ਕਿ ਉੱਥੇ ਸਖੀਆਂ ਦੀ ਚੋਣ ਹੋ ਰਹੀ ਹੈ ਜਾਂ ਨਹੀਂ। ਆਪਣੇ ਲਈ ਮਹੀਨਾਵਾਰ ਸਹਾਇਤਾ ਲੈਣ ਵਾਸਤੇ ਸਖੀ ਬਣਨਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।</p>
      <figure className="scheme-featured-image">
        <Image
          src="/images/guides/punjab-sakhi-yojana-online-registration.webp"
          alt="ਸਤਿਕਾਰ ਸਖੀ ਇੱਕ ਔਰਤ ਨੂੰ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਫਾਰਮ ਭਰਨ ਦਾ ਤਰੀਕਾ ਸਮਝਾਉਂਦੀ ਹੋਈ"
          width={1200}
          height={800}
          sizes="(max-width: 812px) calc(100vw - 2rem), 780px"
          priority
        />
        <figcaption>ਪੰਜਾਬ ਸਕੀਮਜ਼ ਲਈ ਬਣਾਇਆ ਗਿਆ ਚਿੱਤਰ। ਇਹ ਸਰਕਾਰੀ ਤਸਵੀਰ ਨਹੀਂ ਹੈ।</figcaption>
      </figure>
      <p><a className="text-link" href="#benefits">₹1,000 ਜਾਂ ₹1,500 ਲਈ ਅਰਜ਼ੀ ਦੇਣ ਦਾ ਤਰੀਕਾ ↓</a></p>
      <h2>ਕੀ ਸਖੀ ਐਪ ਦਾ ਲੌਗਇਨ ਦਿਸਣ ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਭਰਤੀ ਖੁੱਲ੍ਹੀ ਹੈ?</h2>
      <p>ਸਿਰਫ਼ ਲੌਗਇਨ ਪੰਨਾ ਵੇਖ ਕੇ ਭਰਤੀ ਬਾਰੇ ਪਤਾ ਨਹੀਂ ਲੱਗਦਾ। ਜੇ ਪਹਿਲਾਂ ਮਿਲੀ ਆਈਡੀ ਮੰਗੀ ਜਾ ਰਹੀ ਹੈ ਤਾਂ ਆਂਗਣਵਾੜੀ ਕੇਂਦਰ ਤੋਂ ਪੁੱਛੋ ਕਿ ਇਹ ਲਿੰਕ ਪਹਿਲਾਂ ਚੁਣੀਆਂ ਸਖੀਆਂ ਲਈ ਹੈ ਜਾਂ ਨਹੀਂ। ਕਾਗਜ਼ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਐਪ ਦਾ ਨਾਂ ਤੇ ਲਿੰਕ ਭਰਤੀ ਦੇ ਨੋਟਿਸ ਨਾਲ ਮਿਲਾਓ। ਨਵੀਆਂ ਸਤਿਕਾਰ ਸਖੀਆਂ ਲਈ ਸੂਬੇ ਭਰ ਦਾ ਕੋਈ ਸਾਂਝਾ ਜਨਤਕ ਐਪ ਲਿੰਕ ਸਾਨੂੰ ਤਸਦੀਕ ਨਹੀਂ ਹੋਇਆ।</p>
      <h2>ਮਹਿਲਾ ਸਤਿਕਾਰ ਸਖੀ ਕੀ ਕੰਮ ਕਰਦੀ ਹੈ?</h2>
      <p>ਸਤਿਕਾਰ ਸਖੀ ਮੁੱਖ ਮੰਤਰੀ ਮਾਵਾਂ ਧੀਆਂ ਸਤਿਕਾਰ ਯੋਜਨਾ ਤਹਿਤ ਔਰਤਾਂ ਦੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਰਵਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ। ਮਿਸਾਲ ਵਜੋਂ, ਜੇ ਵਿਆਹ ਤੋਂ ਬਾਅਦ ਕਿਸੇ ਔਰਤ ਦਾ ਨਾਂ ਬਦਲ ਗਿਆ ਹੈ ਅਤੇ ਆਧਾਰ ਤੇ ਵੋਟਰ ਕਾਰਡ ਉੱਤੇ ਵੱਖੋ-ਵੱਖਰੇ ਨਾਂ ਹਨ, ਤਾਂ ਸਖੀ ਦੱਸ ਸਕਦੀ ਹੈ ਕਿ ਕੇਂਦਰ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਹੜੇ ਵੇਰਵਿਆਂ ਦੀ ਜਾਂਚ ਕਰਵਾਈ ਜਾਵੇ। ਅਰਜ਼ੀ ਮਨਜ਼ੂਰ ਕਰਨ ਦਾ ਫ਼ੈਸਲਾ ਵਿਭਾਗ ਕਰਦਾ ਹੈ।</p>
      <h2>ਪੰਜਾਬ ਵਿੱਚ ਸਤਿਕਾਰ ਸਖੀ ਬਣਨ ਲਈ ਅਰਜ਼ੀ ਕਿਵੇਂ ਦੇਈਏ?</h2>
      <ol>
        <li><p>ਆਪਣੇ ਆਂਗਣਵਾੜੀ ਕੇਂਦਰ ਵਿੱਚ ਪਿੰਡ ਦਾ ਨਾਂ ਜਾਂ ਸ਼ਹਿਰ ਦੇ ਵਾਰਡ ਦਾ ਨੰਬਰ ਦੱਸ ਕੇ ਪੁੱਛੋ ਕਿ ਤੁਹਾਡੇ ਇਲਾਕੇ ਵਿੱਚ ਸਖੀਆਂ ਦੀ ਚੋਣ ਕੌਣ ਕਰ ਰਿਹਾ ਹੈ।</p></li>
        <li><p>ਚੋਣ ਦਾ ਤਾਜ਼ਾ ਨੋਟਿਸ ਮੰਗੋ। ਵੇਖੋ ਕਿ ਤੁਹਾਡਾ ਪਿੰਡ ਜਾਂ ਵਾਰਡ ਉਸ ਵਿੱਚ ਸ਼ਾਮਲ ਹੈ ਜਾਂ ਨਹੀਂ। ਯੋਗਤਾ, ਲੋੜੀਂਦੇ ਕਾਗਜ਼, ਆਖ਼ਰੀ ਮਿਤੀ ਅਤੇ ਅਰਜ਼ੀ ਦੇਣ ਦਾ ਤਰੀਕਾ ਪੜ੍ਹੋ। ਨਵੀਆਂ ਅਰਜ਼ੀਆਂ ਲਈ ਪੂਰੇ ਸੂਬੇ ਵਿੱਚ ਇੱਕੋ ਉਮਰ ਹੱਦ ਜਾਂ ਵਿੱਦਿਅਕ ਯੋਗਤਾ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋਈ।</p></li>
        <li><p>ਜੇ ਅਰਜ਼ੀਆਂ ਲਈਆਂ ਜਾ ਰਹੀਆਂ ਹਨ ਤਾਂ ਨੋਟਿਸ ਵਿੱਚ ਦੱਸੇ ਤਰੀਕੇ ਨਾਲ ਅਰਜ਼ੀ ਦਿਓ। ਅਰਜ਼ੀ ਦੀ ਕਾਪੀ ਜਾਂ ਰਸੀਦ ਸੰਭਾਲ ਕੇ ਰੱਖੋ। ਜੇ ਚੋਣ ਹੋ ਚੁੱਕੀ ਹੈ ਤਾਂ ਪੁੱਛੋ ਕਿ ਅਗਲਾ ਨੋਟਿਸ ਕਿੱਥੇ ਲੱਗੇਗਾ।</p></li>
      </ol>
      <aside className="scheme-note"><strong>ਕੇਂਦਰ ਵਿੱਚ ਇਸ ਤਰ੍ਹਾਂ ਪੁੱਛ ਸਕਦੇ ਹੋ</strong><p>“ਕੀ ਮੇਰੇ ਵਾਰਡ ਵਿੱਚ ਸਤਿਕਾਰ ਸਖੀ ਵਜੋਂ ਕੰਮ ਕਰਨ ਲਈ ਅਰਜ਼ੀਆਂ ਲਈਆਂ ਜਾ ਰਹੀਆਂ ਹਨ ਜਾਂ ਸਿਰਫ਼ ਮਹੀਨਾਵਾਰ ਸਹਾਇਤਾ ਲਈ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਹੋ ਰਹੀ ਹੈ? ਚੋਣ ਦਾ ਨੋਟਿਸ ਕਿੱਥੇ ਮਿਲੇਗਾ ਤੇ ਆਖ਼ਰੀ ਮਿਤੀ ਕੀ ਹੈ?”</p></aside>
      <h2>ਕੀ ਸਤਿਕਾਰ ਸਖੀ ਨੂੰ ਹਰ ਮਹੀਨੇ ਤਨਖ਼ਾਹ ਮਿਲਦੀ ਹੈ?</h2>
      <p>ਹਿੰਦੁਸਤਾਨ ਟਾਈਮਜ਼ ਦੀ ਰਿਪੋਰਟ ਮੁਤਾਬਕ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਮੁਹਿੰਮ ਦੌਰਾਨ ਸਖੀ ਲਈ ਪ੍ਰਤੀ ਲਾਭਪਾਤਰੀ ₹300 ਦਾ ਮਿਹਨਤਾਨਾ ਰੱਖਿਆ ਗਿਆ ਸੀ। ਇਹ ਰਕਮ ਸਖੀ ਦੇ ਕੰਮ ਬਦਲੇ ਮਿਲਦੀ ਹੈ। ਲਾਭਪਾਤਰੀ ਦੀ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਮੁਫ਼ਤ ਹੈ। ਜੇ ਤੁਹਾਡੀ ਚੋਣ ਹੁੰਦੀ ਹੈ ਤਾਂ ਪੁੱਛੋ ਕਿ ਕਿਹੜੀਆਂ ਰਜਿਸਟ੍ਰੇਸ਼ਨਾਂ ਦਾ ਮਿਹਨਤਾਨਾ ਮਿਲੇਗਾ ਅਤੇ ਭੁਗਤਾਨ ਕਦੋਂ ਹੋਵੇਗਾ।</p>
      <h2 id="benefits">ਪੰਜਾਬ ਵਿੱਚ ਔਰਤਾਂ ਲਈ ₹1,000 ਜਾਂ ₹1,500 ਮਹੀਨਾ ਲੈਣ ਵਾਸਤੇ ਅਰਜ਼ੀ ਕਿਵੇਂ ਦੇਈਏ?</h2>
      <p>ਅਨੁਸੂਚਿਤ ਜਾਤੀ ਦੀਆਂ ਯੋਗ ਔਰਤਾਂ ਨੂੰ ਹਰ ਮਹੀਨੇ ₹1,500 ਅਤੇ ਹੋਰ ਯੋਗ ਔਰਤਾਂ ਨੂੰ ₹1,000 ਮਿਲਦੇ ਹਨ। ਬਿਨੈਕਾਰ ਦੀ ਉਮਰ ਘੱਟੋ-ਘੱਟ 18 ਸਾਲ ਹੋਵੇ ਅਤੇ ਉਸ ਦਾ ਨਾਂ ਪੰਜਾਬ ਦੀ ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ਦਰਜ ਹੋਵੇ। ਯੋਗਤਾ ਦੀਆਂ ਹੋਰ ਸ਼ਰਤਾਂ ਵੀ ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ।</p>
      <p>ਪਹਿਲਾਂ ਆਪਣੇ ਨੇੜਲੇ ਮਨੋਨੀਤ ਆਂਗਣਵਾੜੀ ਕੇਂਦਰ ਜਾਂ ਸੇਵਾ ਕੇਂਦਰ ਤੋਂ ਪਤਾ ਕਰੋ ਕਿ ਉੱਥੇ ਅਰਜ਼ੀਆਂ ਲਈਆਂ ਜਾ ਰਹੀਆਂ ਹਨ ਜਾਂ ਨਹੀਂ। ਆਧਾਰ ਕਾਰਡ, ਪੰਜਾਬ ਦਾ ਵੋਟਰ ਕਾਰਡ ਅਤੇ ਬੈਂਕ ਪਾਸਬੁੱਕ ਨਾਲ ਲੈ ਕੇ ਜਾਓ। ₹1,500 ਲਈ ਪੁੱਛੋ ਕਿ ਅਨੁਸੂਚਿਤ ਜਾਤੀ ਦਾ ਕਿਹੜਾ ਸਰਟੀਫਿਕੇਟ ਚਾਹੀਦਾ ਹੈ। ਤਸਦੀਕ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣਾ ਨਾਂ, ਬੈਂਕ ਖਾਤਾ ਅਤੇ ਸ਼੍ਰੇਣੀ ਚੈੱਕ ਕਰੋ ਤੇ ਰਸੀਦ ਸੰਭਾਲ ਲਓ।</p>
      <p><Link className="text-link" href="/pa/schemes/mukh-mantri-mawan-dheeyan-satkar-yojana">ਮਾਵਾਂ ਧੀਆਂ ਸਤਿਕਾਰ ਯੋਜਨਾ ਦੀਆਂ ਸਾਰੀਆਂ ਸ਼ਰਤਾਂ ਅਤੇ ਲੋੜੀਂਦੇ ਕਾਗਜ਼ ਵੇਖੋ →</Link></p>
      <section className="faq-section">
        <h2>ਅਕਸਰ ਪੁੱਛੇ ਜਾਂਦੇ ਸਵਾਲ</h2>
        <details><summary>ਕੀ ਦਸੰਬਰ ਵਿੱਚ ਸੂਟ ਦੇਣ ਦੇ ਐਲਾਨ ਨਾਲ ਨਵੀਂ ਭਰਤੀ ਖੁੱਲ੍ਹ ਗਈ ਹੈ?</summary><p>ਨਹੀਂ। ਦਿ ਟ੍ਰਿਬਿਊਨ ਦੀ 18 ਦਸੰਬਰ ਦੀ ਰਿਪੋਰਟ ਮੁਤਾਬਕ ਮੰਤਰੀ ਮੰਡਲ ਨੇ ਪਹਿਲਾਂ ਹੀ ਚੁਣੀਆਂ ਸਖੀਆਂ ਨੂੰ ਸੂਟ ਦੇਣ ਦੀ ਮਨਜ਼ੂਰੀ ਦਿੱਤੀ ਸੀ। ਇਸ ਫ਼ੈਸਲੇ ਵਿੱਚ ਨਵੀਆਂ ਅਰਜ਼ੀਆਂ ਦੀ ਮਿਤੀ ਨਹੀਂ ਦਿੱਤੀ ਗਈ।</p></details>
        <details><summary>ਸਖੀ ਯੋਜਨਾ ਦਾ ਆਨਲਾਈਨ ਫਾਰਮ ਭਰਨ ਦੀ ਆਖ਼ਰੀ ਮਿਤੀ ਕੀ ਹੈ?</summary><p>ਨਵੀਆਂ ਸਖੀਆਂ ਦੀ ਚੋਣ ਲਈ ਪੂਰੇ ਪੰਜਾਬ ਵਾਸਤੇ ਕਿਸੇ ਇੱਕ ਆਖ਼ਰੀ ਮਿਤੀ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਹੋਈ। ਕਾਗਜ਼ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਪਿੰਡ ਜਾਂ ਵਾਰਡ ਦਾ ਤਾਜ਼ਾ ਨੋਟਿਸ ਵੇਖੋ।</p></details>
        <details><summary>₹1,000 ਵਾਲੀ ਸਕੀਮ ਦੀ ਅਰਜ਼ੀ ਦਾ ਸਟੇਟਸ ਕਿਵੇਂ ਪਤਾ ਕਰਾਂ?</summary><p>ਰਸੀਦ ਲੈ ਕੇ ਉਸੇ ਕੇਂਦਰ ਜਾਓ ਜਿੱਥੇ ਅਰਜ਼ੀ ਦਿੱਤੀ ਸੀ। ਪੁੱਛੋ ਕਿ ਤਸਦੀਕ ਪੂਰੀ ਹੋ ਗਈ ਹੈ ਜਾਂ ਕੋਈ ਸੋਧ ਬਾਕੀ ਹੈ। ਜੇ ਰਕਮ ਜਾਰੀ ਹੋ ਚੁੱਕੀ ਹੈ ਤਾਂ ਬੈਂਕ ਸਟੇਟਮੈਂਟ ਵੇਖੋ ਅਤੇ ਬੈਂਕ ਤੋਂ ਪੁੱਛੋ ਕਿ ਆਧਾਰ ਰਾਹੀਂ ਆਉਣ ਵਾਲੀ ਰਕਮ ਕਿਹੜੇ ਖਾਤੇ ਵਿੱਚ ਪੈਂਦੀ ਹੈ।</p></details>
      </section>
      <p><Link className="text-link" href="/pa/guides/sanman-rashi-payment-not-received">ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਤੋਂ ਬਾਅਦ ਵੀ ਪੈਸੇ ਨਹੀਂ ਆਏ? ਇਹ ਕਦਮ ਚੁੱਕੋ →</Link></p>
      <h2>ਸਰਕਾਰੀ ਸੰਪਰਕ ਅਤੇ ਖ਼ਬਰਾਂ ਦੇ ਸਰੋਤ</h2>
      <ul>
        <li><a href="https://punjab.gov.in/government/departments/social-security-and-women-child-development/">ਪੰਜਾਬ ਦਾ ਸਮਾਜਿਕ ਸੁਰੱਖਿਆ ਅਤੇ ਇਸਤਰੀ ਤੇ ਬਾਲ ਵਿਕਾਸ ਵਿਭਾਗ</a></li>
        <li><a href="https://punjab.gov.in/contact-us/">ਪੰਜਾਬ ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ ਹੈਲਪਲਾਈਨ 1100</a></li>
        <li><a href="https://www.hindustantimes.com/cities/chandigarh-news/mawan-dheeyan-satkar-yojana-punjab-government-to-step-up-cash-dole-enrolment-drive-101779220861814-amp.html">ਹਿੰਦੁਸਤਾਨ ਟਾਈਮਜ਼ ਵਿੱਚ ਸਖੀਆਂ ਦੇ ਕੰਮ ਅਤੇ ਮਿਹਨਤਾਨੇ ਬਾਰੇ ਰਿਪੋਰਟ</a></li>
        <li><a href="https://www.tribuneindia.com/news/punjab/punjab-cabinet-gives-nod-for-procuring-suits-for-satkar-yojana-sakhis/">ਦਿ ਟ੍ਰਿਬਿਊਨ ਵਿੱਚ ਮੰਤਰੀ ਮੰਡਲ ਦੇ ਫ਼ੈਸਲੇ ਬਾਰੇ ਰਿਪੋਰਟ</a></li>
      </ul>
      <p className="scheme-note">PunjabSchemes.com ਇੱਕ ਸੁਤੰਤਰ ਜਾਣਕਾਰੀ ਵੈੱਬਸਾਈਟ ਹੈ। ਅਸੀਂ ਅਰਜ਼ੀਆਂ, ਪਛਾਣ ਪੱਤਰ ਜਾਂ ਫੀਸ ਨਹੀਂ ਲੈਂਦੇ।</p>
    </article>
  );
}
