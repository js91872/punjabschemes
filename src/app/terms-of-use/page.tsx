import type { Metadata } from "next";
import Link from "next/link";

const title = "Terms of Use";
const description = "How to use Punjab Schemes guides, preparation sheets, official links and advertising safely.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/terms-of-use" },
  openGraph: { type: "website", title, description, url: "/terms-of-use" },
  twitter: { card: "summary", title, description },
};

export default function TermsPage() {
  return <article className="container section narrow info-page">
    <p className="eyebrow green">Using this website</p>
    <h1>Terms of use</h1>
    <p className="lead">PunjabSchemes.com is an independent guide to public services in Punjab, India. You can read our guides and download preparation sheets for free.</p>
    <p className="policy-date">Effective 27 December 2026</p>
    <p lang="pa">ਇਹ ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ ਹੈ। ਸਾਡੀ ਜਾਣਕਾਰੀ ਮੁਫ਼ਤ ਹੈ। ਅਰਜ਼ੀ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਸਬੰਧਤ ਵਿਭਾਗ ਤੋਂ ਨਿਯਮਾਂ ਅਤੇ ਫੀਸ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।</p>
    <h2>Before you apply</h2>
    <p>Use our checklists to prepare for a visit or an online application. A preparation sheet cannot replace an official form or acknowledgement. Check the latest form, deadline and any service fee with the department. Only the responsible authority can decide your application.</p>
    <h2>Sharing our guides</h2>
    <p>You may share links and print our checklists for personal use or to help someone apply. Keep the source and review date visible. Please <Link href="/contact">contact us</Link> before republishing an entire original guide. Government forms and notices remain subject to the issuing authority’s terms.</p>
    <h2>Protecting applicants</h2>
    <p>Do not present our guides as government orders, use our name to collect fees or ask applicants for documents on our behalf. Never send us a completed application, an OTP or bank details.</p>
    <h2>Ads and external services</h2>
    <p>We may receive advertising revenue. An ad does not indicate our endorsement. When you follow a link, the destination site has its own terms and privacy practices. See our <Link href="/disclaimer">disclaimer</Link> and <Link href="/privacy-policy#advertising">ad privacy choices</Link>.</p>
    <h2>Questions and corrections</h2>
    <p>If a link changes or a guide conflicts with a department notice, <Link href="/contact">send us the page address and the public notice</Link>. Our <Link href="/editorial-policy">editorial policy</Link> explains how we check corrections.</p>
  </article>;
}
