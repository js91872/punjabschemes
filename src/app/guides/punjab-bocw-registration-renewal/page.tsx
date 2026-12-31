import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Punjab BOCW registration and labour card renewal",
  description: "Find the Punjab worker registration form, renew an existing BOCW membership and trace a payment when no receipt appears.",
  alternates: { canonical: "/guides/punjab-bocw-registration-renewal", languages: { "en-IN": "/guides/punjab-bocw-registration-renewal", "pa-IN": "/pa/guides/punjab-bocw-registration-renewal", "x-default": "/guides/punjab-bocw-registration-renewal" } },
};

export default function RenewalGuide() {
  return (
    <article lang="en-IN" className="container section narrow">
      <Link className="text-link" href="/pa/guides/punjab-bocw-registration-renewal" hrefLang="pa-IN">ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ</Link>
      <h1>Punjab BOCW registration and labour card renewal</h1>
      <p>Reviewed 31 December 2026</p>
      <p>If you have worked on a construction site before, start with one question. Have you ever been registered with the Punjab Building and Other Construction Workers Welfare Board? An old card, a message from the Board or a renewal receipt can help you find an existing membership even if you have changed contractors.</p>
      <h2>Choose the service before filling a form</h2>
      <p>A first application creates a worker record. Renewal continues an existing registration. A claim for a child’s education or a daughter’s marriage has its own application. A worker can have paperwork for all three at home, often with different numbers.</p>
      <p>For example, a mason in Hoshiarpur finds an old labour card and a recent receipt for his daughter’s stipend. The recent date on the stipend receipt does not tell him how long his membership is valid. He should check the worker record before deciding whether he needs to renew it. His daughter should retain her scholarship reference.</p>
      <h2>First registration through Punjab Kirti Sahayak</h2>
      <p>The illustrated guide from NIC Punjab shows a New Worker Registration option on the BOCW sign-in screen. Use the official service identified by the Board. If you have already registered and lost the number, look for Forgot Registration on that screen or ask a Sewa Kendra to help identify the record. Avoid creating a second account to get around a forgotten password.</p>
      <p>Before you begin, write down the dates you worked, the locations of the sites and the names of the contractors or employers who can confirm each period. If you worked at two sites in the same month, list the actual dates for each. Mark any overlapping days so you do not count them twice. Ask the centre what evidence it accepts for each period.</p>
      <p>Punjab’s forms directory lists Form 27 for construction worker registration under Department of Labour in English, Punjabi and Hindi. Check the heading and language before printing. If the online service supplies a different form, ask which version is accepted for your application. A declaration about work performed must match your actual work history. Never sign an empty declaration.</p>
      <h2>How to renew an existing Punjab labour card</h2>
      <ol>
        <li>Open the Department of Labour renewal service linked below. Confirm that the heading refers to renewal of a construction worker’s registration. The service listing describes annual renewal and also lists Sewa Kendra assistance.</li>
        <li>Compare the worker number, name and existing validity period with your card. If the name differs or two records appear, have the Board identify the correct record before paying.</li>
        <li>Use Apply Now if available or take the existing details to a Sewa Kendra. If you use Kirti Sahayak, the NIC illustration calls the renewal option Renew Application. Choose one route and retain its acknowledgement.</li>
        <li>Check the period you are paying for and ask for a breakdown of any contribution, service fee and other charges. Save the receipt with the application number and payment date. A bank debit alone does not tell you which period has been renewed.</li>
        <li>Once the renewal is processed, read the new validity dates on the worker record. Keep the updated copy with your old card so you can explain a gap if a claim concerns an earlier period.</li>
      </ol>
      <h2>If you have changed your phone number or district</h2>
      <p>Take an older receipt to the centre and ask which number is attached to the membership. If the phone belonged to a contractor, ask about updating it through an authorised process. Keep control of any verification code during the visit. If you have moved, ask whether the address needs correction and which office will handle any pending request.</p>
      <p>Suppose you registered in Ludhiana and now work in Jalandhar. Tell the centre where you first registered and when you last paid. Ask whether the existing record can be updated locally. A new work address on its own is a poor reason to start a second membership.</p>
      <h2>When money leaves the account but no receipt appears</h2>
      <p>Note the payment date, amount and transaction reference. Check whether the service issued an application number. If it did, give that number to the centre and ask whether payment was linked. If it did not, ask for a payment trace before trying again. Share only the relevant transaction details through an official channel.</p>
      <p>For a DiGi Punjab receipt, use the tracking link below with the Application ID and verify the OTP yourself. If the case is returned for correction, record what is missing and the date by which you must respond. Ask whether to attach the correction to the same file. Keep both acknowledgements until you can see the updated period.</p>
      <h2>What if a scholarship deadline is approaching?</h2>
      <p>Ask the Board which membership dates it considers for that academic session and whether it can record a pending renewal. Carry the renewal acknowledgement and the student’s school papers separately. Do not assume the school deadline will move while your renewal is being processed.</p>
      <p><Link className="text-link" href="/schemes/construction-worker-scholarship-punjab">Check a BOCW scholarship claim</Link></p>
      <h2>Official forms and services</h2>
      <ul>
        <li><a className="text-link" href="https://digi.punjab.gov.in/serviceDetail/renewal-of-registration-construction-worker">DiGi Punjab annual renewal</a></li>
        <li><a className="text-link" href="https://punjab.gov.in/forms/">Punjab forms directory — Department of Labour</a></li>
        <li><a className="text-link" href="https://digi.punjab.gov.in/applicationDetail">Track a DiGi Punjab application</a></li>
        <li><a className="text-link" href="https://cdnbbsr.s3waas.gov.in/s3f8bf09f5fceaea80e1f864a1b48938bf/uploads/2021/09/2025051340.pdf#page=95">NIC Punjab app screenshots (PDF, page 95)</a></li>
      </ul>
      <Link className="text-link" href="/categories/construction-workers">Compare Punjab construction worker benefits</Link>
    </article>
  );
}
