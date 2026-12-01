import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
const title = "Punjab Sanman Rashi December 2026: ₹1,000 and ₹1,500 Payment Update";
const description = "December 1 payment news for Mawan Dheeyan Satkar Yojana, monthly benefit amounts, bank credit checks and the announced January payment.";
const sections = [["December 1 payment update","On 1 December 2026, the Chief Minister announced a transfer of financial assistance to 11.60 lakh women at an event in Kurali, SAS Nagar. News18 also reported that 1.10 lakh women received their first instalment. These are reported programme figures, not a guarantee of payment to every registered applicant."],["How much is the monthly benefit?","Eligible Scheduled Caste women receive ₹1,500 per month; other eligible women receive ₹1,000. The scheme notification requires adult women to be registered Punjab resident voters with valid Aadhaar and Punjab voter ID. Exclusions apply. A bank credit may cover a different number of months, so do not infer rejection merely because a transaction differs from the monthly rate."],["How to confirm your December payment","Check the transaction history of your own bank account using your bank's official app, passbook or branch. Look for the credit amount and transaction date. An SMS is useful but is not the only evidence of payment. Ask the bank to verify any unclear credit entry."],["If your instalment has not arrived","Keep the registration acknowledgement and contact the designated registration centre or responsible social security office to confirm whether your application is verified and included in the payment round. Ask your bank to confirm that the account is active and correctly mapped for Aadhaar-based direct benefit transfers. Do not submit duplicate registrations without advice."],["When is the next instalment?","On 1 November, the Chief Minister announced a further payment on 1 January 2027, covering three months of assistance for eligible beneficiaries. This is an announced plan, not a confirmed future credit. Check for updated government instructions nearer the date."],["Can I see a December beneficiary list online?","We have not established a public official name-by-name list or a dedicated December payment tracker. Avoid websites asking you to enter Aadhaar, bank credentials or OTPs to unlock a payment."]];
export const metadata: Metadata = { title, description, alternates: { canonical: "/guides/sanman-rashi-december-2026", languages: { "en-IN": "/guides/sanman-rashi-december-2026", "pa-IN": "/pa/guides/sanman-rashi-december-2026", "x-default": "/guides/sanman-rashi-december-2026" } }, openGraph: { type: "article", title, description, url: "/guides/sanman-rashi-december-2026" } };
export default function Page() {
 const schema = { "@context": "https://schema.org", "@type": "Article", headline: title, description, datePublished: "2026-12-01", inLanguage: "en-IN", mainEntityOfPage: siteConfig.url + "/guides/sanman-rashi-december-2026", author: { "@type": "Organization", name: "PunjabSchemes Editorial Team" }, publisher: { "@type": "Organization", name: siteConfig.name } };
 return <article className="container section narrow" lang="en">
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
 <nav className="breadcrumbs"><Link href="/">Home</Link><span>›</span><span>Sanman Rashi</span></nav>
 <Link className="text-link" href="/pa/guides/sanman-rashi-december-2026" lang="pa">ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ →</Link>
 <h1>{title}</h1><p className="lead">{description}</p><p><time dateTime="2026-12-01">1 December 2026</time></p>
 {sections.map(([heading, paragraph]) => <section key={heading}><h2>{heading}</h2><p>{paragraph}</p></section>)}
 <p><Link className="text-link" href="/schemes/mukh-mantri-mawan-dheeyan-satkar-yojana">Read the complete scheme eligibility and registration guide →</Link></p>
 <h2>Sources and further guidance</h2><ul>
 <li><a href="https://citizenherald.in/punjab-transfers-sanman-rashi-to-11-60-lakh-women/">Citizen Herald — December 1 announcement</a></li>
 <li><a href="https://www.youtube.com/watch?v=M7BGMgwdEbw">News18 — December instalment</a></li>
 <li><a href="https://www.babushahi.com/full-news.php?id=229183">Babushahi — November 1 announcement</a></li>
 <li><a href="https://punjab.gov.in/government/departments/social-security-and-women-child-development/">Official Social Security Department</a></li></ul>
 <p className="scheme-note">{"Independent editorial update, dated 1 December 2026. The transfer announcement is corroborated by news coverage; individual bank credits and the January payment are not independently verified."}</p>
 <p><Link className="text-link" href="/guides/sanman-rashi-payment-not-received">Payment not received? Follow the troubleshooting guide →</Link></p>
 </article>;
}
