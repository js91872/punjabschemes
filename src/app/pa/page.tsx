import { ServiceGuideCards } from "@/components/service-guide-cards";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { punjabiSchemes } from "@/lib/punjabi-schemes";

export const metadata: Metadata = {
  title: "ਪੰਜਾਬ ਸਰਕਾਰ ਦੀਆਂ ਸਕੀਮਾਂ 2026: Apply Online, Eligibility, Status ਅਤੇ Latest Schemes",
  description:
    "ਪੰਜਾਬ ਸਰਕਾਰ ਦੀਆਂ ਸਕੀਮਾਂ 2026 ਪੰਜਾਬੀ ਵਿੱਚ: Old Age Pension, Widow Pension, SHA Punjab, ਮਹਿਲਾ ਸਕੀਮਾਂ, BOCW/Labour Card, Apply Online, Eligibility, Form ਅਤੇ Status Check ਜਾਣਕਾਰੀ।",

  alternates: {
    canonical: "/pa",
    languages: {
      "pa-IN": "/pa",
      "en-IN": "/",
      "x-default": "/",
    },
  },
};

export default function PunjabiHomePage() {
  const schemes = Object.values(punjabiSchemes);

  return (
    <div lang="pa">
      <section className="hero">
        <div className="container">
          <p className="eyebrow">
            ਪੰਜਾਬ, ਭਾਰਤ ਦੀਆਂ ਸਰਕਾਰੀ ਅਤੇ ਭਲਾਈ ਸਕੀਮਾਂ — ਆਸਾਨ ਪੰਜਾਬੀ ਵਿੱਚ
          </p>

          <h1>ਪੰਜਾਬ ਸਰਕਾਰ ਦੀਆਂ ਸਕੀਮਾਂ 2026 – Apply Online, Eligibility, Form ਅਤੇ Status Check</h1>

          <p className="lead">
            ਪੰਜਾਬ, ਭਾਰਤ ਦੀਆਂ latest government schemes ਬਾਰੇ ਪੰਜਾਬੀ ਵਿੱਚ ਜਾਣੋ। Old Age Pension Punjab, Widow Pension, SHA Punjab Health Card, ਮਹਿਲਾਵਾਂ ਲਈ ₹1,000–₹1,500 ਸਕੀਮ, Ashirwad Scheme, Labour Card ਅਤੇ BOCW benefits ਲਈ eligibility, documents, form, apply online ਅਤੇ status check guidance ਇੱਕ ਥਾਂ ਵੇਖੋ।
          </p>

          <div className="hero-actions">
            <a className="button button-light" href="#punjabi-schemes">
              ਸਾਰੀਆਂ ਪੰਜਾਬੀ ਸਕੀਮਾਂ ਵੇਖੋ
            </a>

            <Link className="button button-ghost" href="/">
              English
            </Link>
          </div>
        </div>
      </section>

      <section className="container section"><div className="section-heading"><h2>ਨਵੀਂ ਜਾਣਕਾਰੀ</h2></div><div className="scheme-grid"><ServiceGuideCards language="pa" /><article className="scheme-card"><Link className="scheme-card-image" href="/pa/guides/punjab-sakhi-yojana-online-registration"><Image src="/images/guides/punjab-sakhi-yojana-online-registration.webp" alt="" width={1200} height={800} unoptimized sizes="(max-width: 680px) calc(100vw - 2rem), (max-width: 900px) 50vw, 370px" /></Link><div className="scheme-card-content"><h3><Link href="/pa/guides/punjab-sakhi-yojana-online-registration">ਪੰਜਾਬ ਸਖੀ ਯੋਜਨਾ ਆਨਲਾਈਨ ਰਜਿਸਟ੍ਰੇਸ਼ਨ 2026</Link></h3><Link className="text-link" href="/pa/guides/punjab-sakhi-yojana-online-registration">ਪੂਰੀ ਜਾਣਕਾਰੀ →</Link></div></article><article className="scheme-card"><Link className="scheme-card-image" href="/pa/guides/punjab-ration-card-status"><Image src="/images/guides/punjab-ration-card-status.svg" alt="" width={1200} height={800} unoptimized sizes="(max-width: 680px) calc(100vw - 2rem), (max-width: 900px) 50vw, 370px" /></Link><div className="scheme-card-content"><h3><Link href="/pa/guides/punjab-ration-card-status">ਸਮਾਰਟ ਰਾਸ਼ਨ ਕਾਰਡ ਦੀ ਸਥਿਤੀ</Link></h3><Link className="text-link" href="/pa/guides/punjab-ration-card-status">ਪੂਰੀ ਜਾਣਕਾਰੀ →</Link></div></article><article className="scheme-card"><Link className="scheme-card-image" href="/pa/guides/meri-rasoi-scheme-punjab"><Image src="/images/guides/meri-rasoi-scheme-punjab.svg" alt="" width={1200} height={800} unoptimized sizes="(max-width: 680px) calc(100vw - 2rem), (max-width: 900px) 50vw, 370px" /></Link><div className="scheme-card-content"><h3><Link href="/pa/guides/meri-rasoi-scheme-punjab">ਮੇਰੀ ਰਸੋਈ ਮੁਫ਼ਤ ਰਾਸ਼ਨ ਕਿੱਟ</Link></h3><Link className="text-link" href="/pa/guides/meri-rasoi-scheme-punjab">ਪੂਰੀ ਜਾਣਕਾਰੀ →</Link></div></article><article className="scheme-card"><Link className="scheme-card-image" href="/pa/guides/sanman-rashi-december-2026"><Image src="/images/guides/sanman-rashi-december-2026.svg" alt="" width={1200} height={800} unoptimized sizes="(max-width: 680px) calc(100vw - 2rem), (max-width: 900px) 50vw, 370px" /></Link><div className="scheme-card-content"><h3><Link href="/pa/guides/sanman-rashi-december-2026">ਸਨਮਾਨ ਰਾਸ਼ੀ ਦਸੰਬਰ ਦੀ ਕਿਸ਼ਤ</Link></h3><Link className="text-link" href="/pa/guides/sanman-rashi-december-2026">ਪੂਰੀ ਜਾਣਕਾਰੀ →</Link></div></article><article className="scheme-card"><Link className="scheme-card-image" href="/pa/guides/sanman-rashi-payment-not-received"><Image src="/images/guides/sanman-rashi-payment-not-received.svg" alt="" width={1200} height={800} unoptimized sizes="(max-width: 680px) calc(100vw - 2rem), (max-width: 900px) 50vw, 370px" /></Link><div className="scheme-card-content"><h3><Link href="/pa/guides/sanman-rashi-payment-not-received">ਸਨਮਾਨ ਰਾਸ਼ੀ ਦੀ ਕਿਸ਼ਤ ਨਹੀਂ ਆਈ</Link></h3><Link className="text-link" href="/pa/guides/sanman-rashi-payment-not-received">ਪੂਰੀ ਜਾਣਕਾਰੀ →</Link></div></article></div></section>
      <section
        className="container section"
        id="punjabi-schemes"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow green">ਪੰਜਾਬੀ ਗਾਈਡ</p>
            <h2>Punjab Government Schemes 2026 ਪੰਜਾਬੀ ਵਿੱਚ ਖੋਜੋ</h2>
          </div>
        </div>

        <div style={{ marginBottom: "2rem" }}>
          <h2>ਪੰਜਾਬ ਵਿੱਚ ਲੋਕ ਸਭ ਤੋਂ ਵੱਧ ਕੀ ਖੋਜ ਰਹੇ ਹਨ?</h2>
          <p>ਸਿੱਧਾ ਆਪਣੀ ਲੋੜ ਵਾਲੀ ਗਾਈਡ ਖੋਲ੍ਹੋ: <Link className="text-link" href="/pa/schemes/mukh-mantri-sehat-yojana-punjab">SHA Punjab eligibility check ਅਤੇ beneficiary search</Link>, {" "}
          <Link className="text-link" href="/pa/schemes/old-age-pension-punjab">Old Age Pension Punjab status ਅਤੇ apply online</Link>, {" "}
          <Link className="text-link" href="/pa/schemes/widow-destitute-pension-punjab">Widow Pension Punjab form ਅਤੇ status</Link>, {" "}
          <Link className="text-link" href="/pa/schemes/aashirwad-scheme-punjab">Ashirwad Scheme Punjab ₹51,000 form/status</Link>, ਅਤੇ {" "}
          <Link className="text-link" href="/pa/schemes/construction-worker-scholarship-punjab">Punjab BOCW scholarship / labour card benefits</Link>।</p>
        </div>

        <div className="scheme-grid">
          {schemes.map((scheme) => (
            <article className="scheme-card" key={scheme.slug}>
              <Link className="scheme-card-image" href={`/pa/schemes/${scheme.slug}`} aria-label={scheme.name}>
                <Image
                  src={scheme.image}
                  alt={scheme.imageAlt}
                  width={1200}
                  height={800}
                  sizes="(max-width: 680px) calc(100vw - 2rem), (max-width: 900px) calc(50vw - 1.6rem), 370px"
                />
              </Link>
              <div className="scheme-card-content">
                <div className="scheme-card-top"><span className="pill">{scheme.category}</span></div>
                <h2><Link href={`/pa/schemes/${scheme.slug}`}>{scheme.name}</Link></h2>
                <p>{scheme.summary}</p>
                <Link className="text-link" href={`/pa/schemes/${scheme.slug}`}>ਪੂਰੀ ਜਾਣਕਾਰੀ ਵੇਖੋ →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="notice">
        <div className="container notice-inner">
          <div>
            <p className="eyebrow">ਜ਼ਰੂਰੀ ਜਾਣਕਾਰੀ</p>
            <h2>PunjabSchemes.com ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ ਹੈ</h2>
          </div>

          <p>
            ਅਸੀਂ ਸਰਕਾਰੀ ਜਾਣਕਾਰੀ ਨੂੰ ਆਸਾਨ ਭਾਸ਼ਾ ਵਿੱਚ ਸਮਝਾਉਂਦੇ ਹਾਂ। ਅਰਜ਼ੀ,
            ਰਕਮ, ਯੋਗਤਾ ਅਤੇ ਆਖਰੀ ਮਿਤੀ ਦੀ ਅੰਤਿਮ ਪੁਸ਼ਟੀ ਹਮੇਸ਼ਾ ਅਧਿਕਾਰਤ ਸਰੋਤ ਤੋਂ ਕਰੋ।
          </p>
        </div>
      </section>
    </div>
  );
}
