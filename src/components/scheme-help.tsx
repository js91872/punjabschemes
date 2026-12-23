import Link from "next/link";
import content from "@/lib/scheme-help.json";
import { getScheme } from "@/lib/schemes";
import { getPunjabiScheme } from "@/lib/punjabi-schemes";

type Locale = "en" | "pa";
const sources: Record<string, [string, string, string][]> = {
  "old-age-pension-punjab": [
    ["https://www.myscheme.gov.in/hi/schemes/oapsp", "myScheme eligibility and monthly rate", "ਮਾਈ ਸਕੀਮ ਉੱਤੇ ਯੋਗਤਾ ਤੇ ਰਕਮ"],
    ["https://sswcd.punjab.gov.in/en/node/5520", "Punjab social security department", "ਪੰਜਾਬ ਸਮਾਜਿਕ ਸੁਰੱਖਿਆ ਵਿਭਾਗ"],
    ["https://digi.punjab.gov.in/applicationDetail", "Track a DiGi Punjab application", "ਡਿਜੀ ਪੰਜਾਬ ਉੱਤੇ ਅਰਜ਼ੀ ਦੀ ਸਥਿਤੀ"],
  ],
  "mukh-mantri-sehat-yojana-punjab": [
    ["https://sha.punjab.gov.in/shapunjab/index.php", "Open State Health Agency Punjab", "ਪੰਜਾਬ ਰਾਜ ਸਿਹਤ ਏਜੰਸੀ ਖੋਲ੍ਹੋ"],
    ["https://www.hindustantimes.com/cities/chandigarh-news/punjab-beneficiaries-can-now-download-10-lakh-health-scheme-cards-from-home-101788539785390.html", "Card download announcement reported by Hindustan Times", "ਕਾਰਡ ਬਾਰੇ ਹਿੰਦੁਸਤਾਨ ਟਾਈਮਜ਼ ਦੀ ਖ਼ਬਰ"],
  ],
  "bebe-nanki-laadli-beti-kalyan-scheme": [
    ["https://web.umang.gov.in/landing/scheme/detail/bnlbks.html", "UMANG benefit schedule", "ਉਮੰਗ ਉੱਤੇ ਲਾਭ ਦਾ ਵੇਰਵਾ"],
  ],
  "aashirwad-scheme-punjab": [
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
    {related && <p>{item.link[locale]} <Link className="text-link" href={`${pa ? "/pa" : ""}/schemes/${item.related}`}>{related.name}</Link>{pa ? "।" : "."}</p>}
  </section>;
}
