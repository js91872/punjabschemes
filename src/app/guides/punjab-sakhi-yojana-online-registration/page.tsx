import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

const title = "Punjab Sakhi Yojana Online Registration 2026";
const description = "Can you apply online to become a Mahila Satkar Sakhi? Check local openings, the reported ₹300 incentive and how to register for Punjab’s ₹1,000 or ₹1,500 payment.";
const url = siteConfig.url + "/guides/punjab-sakhi-yojana-online-registration";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url, languages: {
    "en-IN": "/guides/punjab-sakhi-yojana-online-registration", "pa-IN": "/pa/guides/punjab-sakhi-yojana-online-registration", "x-default": "/guides/punjab-sakhi-yojana-online-registration",
  } },
  openGraph: { type: "article", title, description, url, locale: "en_IN", images: ["/images/guides/punjab-sakhi-yojana-online-registration.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/guides/punjab-sakhi-yojana-online-registration.webp"] },
};

export default function SakhiGuide() {
  const article = {
    "@context": "https://schema.org", "@type": "Article", headline: title, description,
    inLanguage: "en-IN", mainEntityOfPage: url, datePublished: "2026-12-20",
    image: siteConfig.url + "/images/guides/punjab-sakhi-yojana-online-registration.webp",
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
  return (
    <article className="container section narrow" lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      <Link className="text-link" href="/pa/guides/punjab-sakhi-yojana-online-registration" lang="pa">ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ →</Link>
      <h1>{title}</h1>
      <p className="lead">As of 20 December 2026, we could not verify a statewide online form for new Mahila Satkar Sakhis. If you want to help women register in your village or ward, ask about local openings first. If you want the monthly payment for yourself, you can apply for assistance without becoming a Sakhi.</p>
      <figure className="scheme-featured-image">
        <Image
          src="/images/guides/punjab-sakhi-yojana-online-registration.webp"
          alt="A Satkar Sakhi showing a woman how to complete a registration form"
          width={1200}
          height={800}
          sizes="(max-width: 812px) calc(100vw - 2rem), 780px"
          priority
        />
        <figcaption>Illustration created for PunjabSchemes.com to show how a Satkar Sakhi helps with registration.</figcaption>
      </figure>
      <p><a className="text-link" href="#benefits">Go to the ₹1,000 and ₹1,500 application steps ↓</a></p>
      <h2>Does a Sakhi app login mean registration is open?</h2>
      <p>A sign-in screen alone does not tell you who can apply. If a link asks for an assigned ID, ask your local Anganwadi centre whether it is for volunteers already selected in your ward. Before uploading documents, match the app name and link with the current selection notice. We could not confirm a statewide public app link for new Satkar Sakhi applicants.</p>
      <h2>What does a Mahila Satkar Sakhi do?</h2>
      <p>A Satkar Sakhi helps women enrol in Punjab’s Mukh Mantri Mawan Dheeyan Satkar Yojana. For example, if a woman has changed her name after marriage and her voter ID and Aadhaar show different names, a Sakhi can help her identify which details need checking before she visits a registration centre. The department decides whether to approve the application.</p>
      <h2>How to ask about Satkar Sakhi registration in Punjab</h2>
      <ol>
        <li><p>Start at your local Anganwadi centre. Give the name of your village or your municipal ward number and ask who is handling volunteer selection there.</p></li>
        <li><p>Ask for the current selection notice. Check that it covers your area, then read the eligibility rules, document list, closing date and submission instructions. We could not confirm a common age limit or educational qualification for fresh applications.</p></li>
        <li><p>If applications are open, use the method in that notice. Keep a copy of your submission or the receipt. If the local team is already in place, ask where the next notice will appear.</p></li>
      </ol>
      <aside className="scheme-note"><strong>What to ask at the centre</strong><p>“Are you accepting applications to work as a Satkar Sakhi in my ward, or are you registering women for monthly payments? Where can I see the notice and the last date?”</p></aside>
      <h2>Does a Sakhi earn a monthly salary?</h2>
      <p>Hindustan Times reported an incentive of ₹300 per beneficiary registration during the enrolment drive. That figure refers to payment for the volunteer’s work. Beneficiaries register free of charge. If you are offered a role, ask which registrations count and when the department pays the incentive.</p>
      <h2 id="benefits">How to apply for the ₹1,000 or ₹1,500 women’s scheme in Punjab</h2>
      <p>Eligible Scheduled Caste women receive ₹1,500 a month and other eligible women receive ₹1,000. Applicants must be at least 18 and registered as voters in Punjab. Additional eligibility rules and exclusions apply.</p>
      <p>Confirm that your nearest designated Anganwadi centre or Sewa Kendra is taking applications. Bring your Aadhaar, Punjab voter ID and bank passbook. For the ₹1,500 category, ask which Scheduled Caste certificate the centre accepts. Check your name, bank details and category before authentication, then keep the acknowledgement.</p>
      <p><Link className="text-link" href="/schemes/mukh-mantri-mawan-dheeyan-satkar-yojana">Check full eligibility and documents for Mawan Dheeyan Satkar Yojana →</Link></p>
      <section className="faq-section">
        <h2>Frequently asked questions</h2>
        <details><summary>Is the December announcement about suits a new recruitment notice?</summary><p>No. The Tribune reported on 18 December that the Cabinet approved suits for women already appointed as Sakhis. That decision does not give a new application date.</p></details>
        <details><summary>Is there a last date for the Punjab Sakhi Yojana online form?</summary><p>We could not verify a statewide closing date for new volunteers. Check the date on a current notice for your village or ward before submitting documents.</p></details>
        <details><summary>How can I check my ₹1,000 scheme status if I have already applied?</summary><p>Take your acknowledgement to the centre where you applied. Ask whether verification is complete or a correction is pending. If payment has been released, check your bank statement and ask the bank to confirm which account receives Aadhaar-based transfers.</p></details>
      </section>
      <p><Link className="text-link" href="/guides/sanman-rashi-payment-not-received">Registered but still waiting for payment? Check these steps →</Link></p>
      <h2>Official contacts and reporting</h2>
      <ul>
        <li><a href="https://punjab.gov.in/government/departments/social-security-and-women-child-development/">Punjab Department of Social Security and Women and Child Development</a></li>
        <li><a href="https://punjab.gov.in/contact-us/">Punjab citizen services helpline 1100</a></li>
        <li><a href="https://www.hindustantimes.com/cities/chandigarh-news/mawan-dheeyan-satkar-yojana-punjab-government-to-step-up-cash-dole-enrolment-drive-101779220861814-amp.html">Hindustan Times on volunteer duties and incentives</a></li>
        <li><a href="https://www.tribuneindia.com/news/punjab/punjab-cabinet-gives-nod-for-procuring-suits-for-satkar-yojana-sakhis/">The Tribune on the Cabinet decision</a></li>
      </ul>
      <p className="scheme-note">PunjabSchemes.com is an independent guide. We do not collect applications, identity documents or fees.</p>
    </article>
  );
}
