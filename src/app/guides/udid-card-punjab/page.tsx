import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { serviceGuides } from "@/lib/service-guides";
import { siteConfig } from "@/lib/site";

const guide = serviceGuides[1];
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
      <p className="lead">If you applied online for a disability certificate in Punjab and the screen still says “Submitted”, check which hospital you selected. The national UDID portal directs applicants at this stage to visit that hospital’s disability certification section for verification and assessment scheduling. Keep your enrolment number handy. If travel is difficult, phone the section first to confirm where to report and when the relevant staff will be available.</p>
      <figure className="scheme-featured-image">
        <Image src={image} alt={alt} width={1200} height={675} unoptimized loading="eager" />
        <figcaption>AI-generated illustration</figcaption>
      </figure>
      <h2>Official services and sources</h2>
      <ul>
        <li><a className="text-link" href="https://swavlambancard.gov.in/Applyforudid">Apply for UDID and see hospital steps</a></li>
        <li><a className="text-link" href="https://swavlambancard.gov.in/track-your-application">Track your application</a></li>
        <li><a className="text-link" href="https://depwd.gov.in/en/udid-scheme/">Department guide to eligibility and documents</a></li>
      </ul>
      <p><Link className="text-link" href="/schemes/disabled-person-pension-punjab">Punjab disability pension eligibility and documents →</Link></p>
      <h2>Decide which service you need</h2>
      <p>A disability certificate records the medical authority’s assessment. The Unique Disability ID card helps identify the person across participating services. Punjab’s disability pension is a separate application for financial assistance. A family may need both services, but a receipt for one cannot tell you what happened to the other. Look at the heading on your last receipt before you begin a status search.</p>
      <p>For example, a family in Moga might have a pension application receipt from a Sewa Kendra and an enrolment acknowledgement from the national disability portal. If the hospital wants to locate an assessment, start with the UDID acknowledgement. If the family wants to know why a pension payment has stopped, take the pension reference to the office handling the benefit. Keep the two references on separate lines in your notes.</p>
      <p>The Department of Empowerment of Persons with Disabilities describes the national process for Indian citizens with a disability recognised under the Rights of Persons with Disabilities Act. A legal guardian can apply for a minor or someone whose disability prevents them from applying independently. If you are helping an adult complete a form, involve them in checking the information and deciding how they want to receive updates.</p>
      <h2>Already have a paper certificate?</h2>
      <p>Find the issuing hospital, certificate number, date of issue and any validity period printed on the document. Check the back for an endorsement or a renewal entry. The national project also covers people who want to digitise an existing paper certificate. Tell the certification desk about the earlier document before choosing a fresh application. Ask which route applies if the issuing hospital has changed its name or you now live in another district.</p>
      <p>A missing plastic card is a different problem. If you already have a UDID number, start with the tracking service or the account login on the official website. Find out whether the certificate has already been issued and what options are available for obtaining another copy. Starting from the beginning can leave you following two references without knowing which one the hospital is processing.</p>
      <h2>Put together a readable document set</h2>
      <p>The department lists a passport photograph, signature or thumb impression, identity proof and relevant medical records. Check the current application for the precise identity and address requirements, including the Aadhaar details requested for your situation. Have your present address proof available if it differs from your identity document. Follow the live form for accepted formats and size limits. A list sent in an old message may describe an earlier form.</p>
      <p>Arrange medical records by date. Put the report most relevant to the assessment near the front and keep any earlier certificate with it. For a report printed on both sides, check whether the conclusion or signature is on the reverse. When scanning a folded sheet, flatten the crease so it does not hide a line. Open every file and enlarge it until you can read the patient name, date and issuing facility.</p>
      <p>For a child, separate the child’s documents from those belonging to the guardian. Read the field label before entering each name. If the form asks for the applicant’s photograph, check that the file you selected actually shows the applicant. Ask the hospital what evidence of guardianship it needs in your circumstances. Avoid guessing which family member should sign when the instructions are unclear.</p>
      <h2>Choose a hospital and keep proof of submission</h2>
      <p>Open the national portal from the official links below and select Apply for UDID. Register or sign in as directed. Enter personal and contact details carefully. In a village address, check the post office, district and PIN code as well as the village name. The portal says the physical card is sent by Speed Post to the registered address. An incomplete address can matter long after your assessment.</p>
      <p>Read the hospital choices offered for your application. If two facilities have similar names, check the town and district before selecting one. Save the name exactly as it appears. For someone who needs an accessible entrance, ask which gate is closest to the certification section and whether a lift serves the assessment room. The outpatient registration building and the medical board room may be some distance apart.</p>
      <p>Review the upload previews before submitting. Save the final acknowledgement, including the enrolment number and date. A screenshot of a partly filled form will not help the hospital find a submitted record. If the connection drops after you press submit, check for an acknowledgement and use the tracking service before trying to send the same details again.</p>
      <h2>How to check UDID status online</h2>
      <p>Open Track Your Application. The portal offers searches using a UDID number, mobile number, enrolment number or Aadhaar number. Use the enrolment number from your acknowledgement if the card has yet to be issued. Select the matching option before entering the number. A common mix-up is typing a hospital registration number into the enrolment field. Compare the labels as well as the digits.</p>
      <p>If the search returns no matching entry, check for an extra space copied from a message or a character missed at the end of a line. Try another available search method on the official portal. When a phone is shared, check the applicant’s name before acting on any result. Record the exact status and date so you can tell the desk what you saw.</p>
      <h2>What happens at the hospital?</h2>
      <p>At the verification counter, show the acknowledgement and ask whether staff need to check an original, correct an entry or arrange an assessment. If a document is unclear, ask which page needs replacing and where the corrected copy should go. Keep the old acknowledgement until the staff confirm how to follow the corrected record. Before leaving, repeat the next step back to the person helping you.</p>
      <p>After verification, the competent authority assigns the relevant specialist doctors. Their assessment goes to the medical board, which reviews the findings and determines the type and percentage of disability. The medical authority then generates the certificate and card on the basis of that assessment. A private report can help explain medical history, but the figure in it does not settle the board’s decision.</p>
      <p>Ask whether the date you have been given is for document verification, a specialist examination or a board visit. Write down the department, building, time and any reports requested. If several specialists are involved, check which visit comes first and where each report should go. This can spare a family a second journey simply to deliver a paper to another counter.</p>
      <h2>If the application stops moving</h2>
      <p>Take a short written history to the certification section. For instance, “I submitted on Monday, showed my original documents on Thursday and was asked to wait for a specialist appointment. Has a date been assigned?” A precise question helps staff distinguish an outstanding document check from a scheduling delay. Ask for the next contact point and when to follow up. There is no single appointment date that applies to every Punjab hospital.</p>
      <p>If the portal reports a rejection, obtain the recorded reason before taking further action. A missing document and a disagreement with an assessment need different responses. Ask the issuing authority for the applicable correction or appeal procedure and any deadline. Keep a dated copy of the decision and proof of anything you submit. Use the official contact channel for personal details and leave medical records out of public complaints.</p>
      <h2>Check the certificate before using it</h2>
      <p>Compare your name, date of birth and certificate details with your records. Look for a date by which reassessment is required and put a reminder in your calendar if one is printed. If the issued document contains an error, contact the issuing authority about the correction process. Do not edit the downloaded file yourself.</p>
      <p>Finally, if your purpose is a Punjab pension, check the state scheme conditions separately. Ask which certificate the receiving office needs and keep the pension receipt once you apply. A family member helping with both processes should return the originals to the applicant and remove unnecessary scans from any shared device.</p>
    </article>
  );
}
