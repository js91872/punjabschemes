import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { serviceGuides } from "@/lib/service-guides";
import { siteConfig } from "@/lib/site";

const guide = serviceGuides[0];
const { title, description, alt } = guide.en;
const en = `/guides/${guide.slug}`;
const pa = `/pa${en}`;
const url = siteConfig.url + en;
const image = `/images/guides/${guide.slug}.webp`;

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url, languages: { "en-IN": en, "pa-IN": pa, "x-default": en } },
  openGraph: { type: "article", title, description, url, locale: "en_IN", images: [{ url: image, width: 1200, height: 675, alt }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function Guide() {
  const article = {
    "@context": "https://schema.org", "@type": "Article", headline: title, description,
    inLanguage: "en-IN", mainEntityOfPage: url, datePublished: "2026-12-20",
    image: siteConfig.url + image,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
  return (
    <article className="container section narrow" lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      <Link className="text-link" href={pa} lang="pa">ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ →</Link>
      <h1>{title}</h1>
      <p className="policy-date">Sources checked 20 December 2026</p>
      <p className="lead">An ABHA card helps you find and share health records. If you came here to check whether a hospital in Punjab will treat you without charging you at admission, ask its scheme desk to check your coverage first. An Ayushman Bharat Health Account gives you a digital health identity. Showing that identity alone does not tell the billing desk who will pay for an operation.</p>
      <figure className="scheme-featured-image">
        <Image src={image} alt={alt} width={1200} height={675} unoptimized loading="eager" />
        <figcaption>AI-generated illustration</figcaption>
      </figure>
      <h2>Official services and sources</h2>
      <ul>
        <li><a className="text-link" href="https://abha.abdm.gov.in/abha/v3/">Create or access ABHA</a></li>
        <li><a className="text-link" href="https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2017129">Health Ministry guide to ABHA numbers and addresses</a></li>
        <li><a className="text-link" href="https://abdm.gov.in/strapicms/uploads/ABHA_POCKET_SIZE_final_62e3dbc0fc.pdf">Registration options and helpline (PDF)</a></li>
      </ul>
      <p><Link className="text-link" href="/schemes/mukh-mantri-sehat-yojana-punjab">Punjab cashless treatment and hospital eligibility →</Link></p>
      <p>Creating an ABHA number is free. Start with the official registration link below if this is your first account. If you only need a replacement copy, use the existing account instead.</p>
      <h2>Which number is the receptionist asking for?</h2>
      <p>Three different numbers can appear on papers from the same visit. Your ABHA number has 14 digits and identifies you across participating services. A hospital may also print its own patient number on your outpatient slip. Staff can use that local number to find your earlier appointments at that hospital. A third number might identify your membership in a health scheme. Keep the labels beside the numbers when copying them into your own notes.</p>
      <p>Suppose you visited a clinic in Hoshiarpur last month and now have a follow-up in Jalandhar. If the second clinic asks for your old report, a photograph of your ABHA card will give them an identifier. It will not show the result of your test. You need the actual report, either on paper or available digitally through a participating service. Before travelling, open the report and check the patient name, laboratory and collection date.</p>
      <h2>Check for an existing account before registering</h2>
      <p>Look at an earlier outpatient slip, a saved card or messages from the last time a hospital helped you register. An ABHA address can look like a username followed by @abdm. It helps you exchange records through a compatible health app. It is different from the 14-digit number. If you see an address, try signing in to your existing account before starting a new registration.</p>
      <p>Open the official ABHA website using the link below. Choose the login or recovery option that matches the information you still have. Use a phone you control. If several family members use the same mobile, look carefully at the profile you select. Check the full name and year of birth before downloading anything. A successful phone verification alone does not tell you whose card is on screen.</p>
      <p>If your old phone number is inactive, make a note of which step stops you. For example, you may know your ABHA number but be unable to receive the verification message. Explain that specific problem at a participating facility or call the national helpline on 14477. Ask how to regain access before creating another account. You can describe the problem without reading a one-time password to anyone.</p>
      <h2>Create an ABHA number using your phone</h2>
      <p>Start on the National Health Authority website linked below. Select the option to create an ABHA number. For the Aadhaar route, keep your Aadhaar details and access to the linked mobile ready. Read the authorisation shown on the screen. Check which service is asking to verify your identity and what information it will receive. Enter the verification code yourself in the session you started.</p>
      <p>Review the details returned after verification. Pay particular attention to spelling, date of birth and the phone number you expect to use later. A Punjabi name may have several English spellings. Compare the one on screen with the one your hospital uses. If they differ, ask the registration desk which record needs correction before linking reports. Keep the original spelling on an issued report intact.</p>
      <p>Complete the remaining contact checks requested by the portal. If asked to choose an address, pick something you can remember without including a diagnosis, Aadhaar number or full date of birth. Save the number and address separately with clear labels. Sign out and try opening the account once more while you still have time to get help. This small check can save a trip when you need a report later.</p>
      <h2>Get help at a hospital without leaving your details behind</h2>
      <p>The national mission also lists assisted creation at participating facilities. Phone the hospital before travelling and ask whether its registration counter offers ABHA creation or only uses existing numbers. If you cannot receive an Aadhaar verification message, ask which other verification methods that counter supports and what identification you should bring. This is especially useful when arranging transport for an older relative.</p>
      <p>At the desk, ask the operator to show you the name and phone number before saving them. If you are assisting a parent, explain what the operator is requesting and let your parent make the choice. Ask for the card or a way to retrieve it on your own device. Avoid leaving the only copy in a shopkeeper’s inbox or on a public computer.</p>
      <h2>Download the card and check the file</h2>
      <p>Sign in through the official service and open your profile or card view. Choose the download option where offered. On an Android phone, look in the browser’s downloads list or the Downloads folder in the Files app. If nothing appears, check whether the card opened in a new tab before repeatedly pressing the button. The exact menu names can change between versions.</p>
      <p>Open the saved copy with mobile data switched off. If you can still see the name and complete number, you have a file you can show even when the hospital signal is weak. Use a filename you recognise without putting the full identifier in it. If you print a copy, collect any misprints and remove the file from a shared computer, including its deleted files folder.</p>
      <h2>Why a laboratory report may be missing</h2>
      <p>Creating an account does not automatically convert every old paper record into a digital one. Start with the laboratory that performed the test. Ask whether it issues digital records through the Ayushman Bharat Digital Mission and whether this particular report has been released. Keep the local receipt number and test date handy. A laboratory can often locate the visit more easily with those details.</p>
      <p>Next, check which profile was used at registration. In your compatible personal health records app, look for the option to find or link records from the facility. Follow its verification steps and check the dates of the available visits. If an expected report is still absent, request a copy directly from the provider. Carry that copy to the appointment while you sort out the digital link.</p>
      <p>If a report appears under your name but describes a visit you never made, stop before sharing it. Contact the issuing facility through a verified phone number and ask its records team to investigate. Give the date and reference needed to locate the entry. Avoid forwarding another patient’s report to a public support group or uploading it to a complaint posted on social media.</p>
      <h2>Read a sharing request before approving it</h2>
      <p>Imagine a doctor needs the blood report from your most recent visit. Look for the requesting organisation, the kind of records requested, the period covered and how long access will last. If the request includes several years of unrelated visits, ask why that range is needed. Where the app allows, narrow the selection or ask for a fresh request covering the relevant report.</p>
      <p>A request that arrives just after an appointment may be genuine, but timing alone is a poor check. If the organisation name is unfamiliar, call the clinic using the number on your appointment slip. Ask the clinic to identify the requesting facility. Review active permissions in the app after the consultation and withdraw access you no longer want where that control is available.</p>
      <h2>What to carry for a planned admission in Punjab</h2>
      <p>Keep two sets of papers. Put the referral, prescriptions, reports and patient identifiers together for the clinical team. Separately keep your scheme details and any written confirmation about treatment coverage for the help desk. Ask whether this hospital participates in your scheme, whether the proposed procedure is covered and whether approval is still pending. Write down the answer and the reference the desk gives you.</p>
      <p>If you leave with just one task, choose it according to the problem. For a lost card, recover the existing account. For a missing test result, contact the laboratory. For a question about payment, speak to the scheme desk. Taking the right receipt to the right counter is usually more useful than printing another copy of the same card.</p>
    </article>
  );
}
