import Link from "next/link";
import content from "@/lib/scheme-help.json";
import { getScheme } from "@/lib/schemes";
import { getPunjabiScheme } from "@/lib/punjabi-schemes";

type Locale = "en" | "pa";
const sources: Record<string, [string, string, string][]> = {
  "construction-worker-scholarship-punjab": [
    ["https://cdnbbsr.s3waas.gov.in/s3f8bf09f5fceaea80e1f864a1b48938bf/uploads/2021/09/2025051340.pdf#page=95", "NIC Punjab guide to Kirti Sahayak (PDF, page 95)", "ਕਿਰਤੀ ਸਹਾਇਕ ਦੀ ਸਰਕਾਰੀ ਗਾਈਡ (PDF, ਸਫ਼ਾ 95)"],
  ],
  "widow-destitute-pension-punjab": [["https://digi.punjab.gov.in/applicationDetail", "Track Service for DiGi Punjab receipts", "ਡਿਜੀ ਪੰਜਾਬ ਦੀ ਰਸੀਦ ਲਈ ਅਰਜ਼ੀ ਚੈੱਕ ਕਰੋ"]],
  "old-age-pension-punjab": [
    ["https://www.myscheme.gov.in/hi/schemes/oapsp", "myScheme eligibility and monthly rate", "ਮਾਈ ਸਕੀਮ ਉੱਤੇ ਯੋਗਤਾ ਤੇ ਰਕਮ"],
    ["https://sswcd.punjab.gov.in/en/node/5520", "Punjab social security department", "ਪੰਜਾਬ ਸਮਾਜਿਕ ਸੁਰੱਖਿਆ ਵਿਭਾਗ"],
    ["https://digi.punjab.gov.in/applicationDetail", "Track a DiGi Punjab application", "ਡਿਜੀ ਪੰਜਾਬ ਉੱਤੇ ਅਰਜ਼ੀ ਦੀ ਸਥਿਤੀ"],
  ],
  "mukh-mantri-sehat-yojana-punjab": [
    ["https://sha.punjab.gov.in/shapunjab/index.php", "Open State Health Agency Punjab", "ਪੰਜਾਬ ਰਾਜ ਸਿਹਤ ਏਜੰਸੀ ਖੋਲ੍ਹੋ"],
    ["https://beneficiary.nha.gov.in/", "National beneficiary portal for PM-JAY", "ਪੀਐੱਮ ਜੇਏਵਾਈ ਦਾ ਕੌਮੀ ਲਾਭਪਾਤਰੀ ਪੋਰਟਲ"],
    ["https://www.hindustantimes.com/cities/chandigarh-news/punjab-beneficiaries-can-now-download-10-lakh-health-scheme-cards-from-home-101788539785390.html", "Card download announcement reported by Hindustan Times", "ਕਾਰਡ ਬਾਰੇ ਹਿੰਦੁਸਤਾਨ ਟਾਈਮਜ਼ ਦੀ ਖ਼ਬਰ"],
  ],
  "bebe-nanki-laadli-beti-kalyan-scheme": [
    ["https://web.umang.gov.in/landing/scheme/detail/bnlbks.html", "UMANG benefit schedule", "ਉਮੰਗ ਉੱਤੇ ਲਾਭ ਦਾ ਵੇਰਵਾ"],
  ],
  "aashirwad-scheme-punjab": [
    ["https://digi.punjab.gov.in/applicationDetail", "Track Service for DiGi Punjab receipts", "ਡਿਜੀ ਪੰਜਾਬ ਦੀ ਰਸੀਦ ਲਈ ਅਰਜ਼ੀ ਚੈੱਕ ਕਰੋ"],
    ["https://ashirwad.punjab.gov.in/", "Open the official Ashirwad portal", "ਸਰਕਾਰੀ ਆਸ਼ੀਰਵਾਦ ਪੋਰਟਲ ਖੋਲ੍ਹੋ"],
  ],
};

export function SchemeHelp({ slug, locale, intro = false }: { slug: string; locale: Locale; intro?: boolean }) {
  const item = content[slug as keyof typeof content];
  if (!item) return null;
  const pa = locale === "pa";
  const related = pa ? getPunjabiScheme(item.related) : getScheme(item.related);
  const links = sources[slug];
  const sections = item[locale];
  if (intro) return <>
    {links && <ul>{links.map(([href, enLabel, paLabel]) =>
      <li key={href}><a className="text-link" href={href}>{pa ? paLabel : enLabel}</a></li>
    )}</ul>}
    <p><a className="text-link" href="#practical-help">{sections[0].title} ↓</a></p>
  </>;
  return <section id="practical-help">
    {sections.map(({ title, body }) => <section key={title}>
      <h2>{title}</h2>
      {body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </section>)}
    {slug === "construction-worker-scholarship-punjab" && <p><Link className="text-link" href={pa ? "/pa/guides/punjab-bocw-registration-renewal" : "/guides/punjab-bocw-registration-renewal"}>{pa ? "ਉਸਾਰੀ ਕਾਮੇ ਦੀ ਮੈਂਬਰਸ਼ਿਪ ਨਵਿਆਉਣ ਦਾ ਤਰੀਕਾ" : "How to renew the worker’s BOCW registration"}</Link></p>}
    {related && <p>{item.link[locale]} <Link className="text-link" href={`${pa ? "/pa" : ""}/schemes/${item.related}`}>{related.name}</Link>{pa ? "।" : "."}</p>}
  </section>;
}
