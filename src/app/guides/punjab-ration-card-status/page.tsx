import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Punjab Smart Ration Card 2026: New List and Status Check",
  description: "Check Punjab ration card records, application status and ration distribution using official portals. What to do if your new card is missing.",
  alternates: { canonical: "/guides/punjab-ration-card-status", languages: { "en-IN": "/guides/punjab-ration-card-status", "pa-IN": "/pa/guides/punjab-ration-card-status", "x-default": "/guides/punjab-ration-card-status" } },
};

export default function Page() {
  return <article className="container section narrow">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"Article","headline":"Punjab Smart Ration Card 2026: New List and Status Check","inLanguage":"en-IN","mainEntityOfPage":"https://punjabschemes.com/guides/punjab-ration-card-status","author":{"@type":"Organization","name":"PunjabSchemes Editorial Team"},"publisher":{"@type":"Organization","name":"Punjab Schemes"}}) }} />
    <nav className="breadcrumbs"><Link href="/">Home</Link><span>›</span><span>Ration card status</span></nav>
    <Link className="text-link" href="/pa/guides/punjab-ration-card-status" lang="pa">ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ →</Link>
    <h1>Punjab Smart Ration Card 2026: New List and Status Check</h1>
    <p className="lead">To check your existing ration card, use Punjab&apos;s official ePoS portal. If you applied for a new card, keep your application reference and contact the food supplies office if the online record is unavailable.</p>
    <p>On 17 November 2026, the Chief Minister announced an expansion of food assistance to another 10 lakh beneficiaries, as reported by <a href="https://www.tribuneindia.com/news/punjab/punjab-cm-mann-extends-food-for-all-meri-rasoi-schemes-to-another-10-lakh-beneficiaries/">The Tribune</a>. This announcement does not establish that every applicant has been approved or that all cards have been delivered.</p>
    <h2>Where to check your ration card</h2>
    <ul><li><a href="https://epos.punjab.gov.in/">Punjab ePoS</a>: existing ration card and distribution records.</li><li><a href="https://ercms.punjab.gov.in/">Punjab ERCMS</a>: ration card management and application services, subject to availability.</li><li><a href="https://www.nfsa.gov.in/State/PB">National Food Security Act portal</a>: official Punjab service links.</li></ul>
    <h2>How to check the status of a new application</h2>
    <ol><li>Find the reference number on your application acknowledgement.</li><li>Open ERCMS and look for the available citizen application or tracking service.</li><li>If tracking is not available, take your acknowledgement to the District Food and Supply Controller office.</li><li>Ask whether verification is pending, the application has been approved, or any correction is required.</li></ol>
    <h2>How to check ration distribution</h2>
    <p>Visit the official <a href="https://epos.punjab.gov.in/RationDrawlStatus.jsp">ration drawl status page</a> for distribution records. An existing card record and a new application reference serve different purposes. A distribution entry is not proof that a separate new application has been approved.</p>
    <h2>What if your name is missing?</h2>
    <p>Keep your application receipt, identity and address evidence, and existing household card details if applicable. Ask the district office to check your record before submitting another application. If the recorded address or family details are incorrect, request the authorized correction procedure. Do not assume that a missing online entry means rejection.</p>
    <h2>Is a new beneficiary list available?</h2>
    <p>We have not verified a public, statewide name-by-name list for the November expansion. Use the official channels rather than downloading lists from unknown websites. Never pay anyone to add your name or disclose an OTP to a person claiming to approve your card.</p>
    <h2>Frequently asked questions</h2>
    <details><summary>Does applying guarantee a ration card?</summary><p>No. The department must verify eligibility and approve the application.</p></details>
    <details><summary>Can I apply again if the portal is unavailable?</summary><p>Ask the district office about the current application window and whether your earlier application is still active before filing again.</p></details>
    <details><summary>Who decides eligibility?</summary><p>The responsible food supplies department, not PunjabSchemes.com.</p></details>
    <p className="scheme-note">Independent guidance. Government links reviewed on 1 December 2026; individual approval and local delivery dates have not been verified.</p>
    <p><a href="https://punjab.gov.in/department-of-food-civil-supplies-and-consumer-affairs/">Responsible government department</a></p>
  <p><Link className="text-link" href="/guides/meri-rasoi-scheme-punjab">Meri Rasoi scheme eligibility and collection →</Link></p>
  </article>;
}
