import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PunjabSchemes.com handles website visits, emails, technical logs, cookies and third-party services.",
  openGraph: { type: "website", title: "Privacy Policy", description: "How PunjabSchemes.com handles website visits, emails, technical logs, cookies and third-party services.", url: "/privacy-policy" },
  twitter: { card: "summary", title: "Privacy Policy", description: "How PunjabSchemes.com handles website visits, emails, technical logs, cookies and third-party services." },
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return <article className="container section narrow info-page">
    <p className="eyebrow green">Your privacy</p><h1>Privacy policy</h1>
    <p className="lead">This policy explains the information PunjabSchemes.com may receive when you browse the website or contact us, why it may be processed and the choices available to you.</p>
    <p className="policy-date">Effective 18 August 2026 · Last updated 27 December 2026</p>

    <p><a href="#advertising">Manage personalised ads</a> · <a lang="pa" href="#advertising-pa">ਇਸ਼ਤਿਹਾਰਾਂ ਅਤੇ ਕੂਕੀਜ਼ ਬਾਰੇ ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ</a></p>
    <h2>Information you provide</h2>
    <p>If you email us, we receive the email address, name and content you choose to provide. We use it to review and respond to the enquiry, investigate a correction or protect the website. Please do not send Aadhaar numbers, voter IDs, bank details, OTPs, passwords, medical records, identity-document scans or completed government applications.</p>

    <h2>Technical information</h2>
    <p>Our hosting and security providers may automatically process standard technical information such as IP address, browser and device type, requested page, referring page, date and time, and error or security events. This information is used to deliver the site, diagnose failures, prevent abuse and maintain security. Technical logs may be retained by the provider according to its operational and legal requirements.</p>

    <h2>Cookies and Google Analytics</h2>
    <p>PunjabSchemes.com uses Google Analytics 4 to understand how visitors find and use the website. Google Analytics may use cookies or similar technologies and process information such as pages viewed, approximate location, browser and device information, referring source, interactions, session timing and an online identifier. IP addresses may be processed by Google as part of providing and protecting the service. We use summary reports to improve our guides. We do not intentionally send scheme-application documents, Aadhaar numbers or bank details to Google Analytics.</p>
    <p>When you select a form, preparation PDF or portal in the forms section of a scheme guide, we may send Google Analytics the scheme name, type of link and page language. This tells us which resources readers use. The click record does not include your answers on a government form.</p>
    <p>You can restrict or delete cookies using your browser settings. Blocking analytics cookies or scripts should not prevent access to the scheme guides, although measurement may be incomplete. Google processes analytics data under its own terms and privacy practices; see <a href="https://policies.google.com/privacy" rel="noopener noreferrer">Google&apos;s Privacy Policy</a>.</p>

    <h2>How information is used</h2>
    <ul>
      <li>To operate, secure and improve PunjabSchemes.com</li>
      <li>To answer messages and investigate correction reports</li>
      <li>To understand and fix technical errors or abuse</li>
      <li>To measure readership, navigation and content performance through aggregated analytics</li>
      <li>To deliver and measure advertising where displayed</li>
      <li>To comply with lawful obligations and enforce website protections</li>
    </ul>

    <section id="advertising">
      <h2>Google AdSense and your advertising choices</h2>
      <p>Advertising may help keep our guides free. When a page displays Google AdSense ads, Google and other third-party vendors may use cookies, IP addresses, device identifiers and information about visits to this site and other websites to deliver and measure ads and prevent fraud. Google advertising cookies allow Google and its partners to personalise ads based on past visits, subject to your choices and any required consent. Non-personalised ads can still use cookies to limit repetition, measure performance and detect abuse.</p>
      <h3>How to change your ad preferences</h3>
      <p>Visit <a href="https://myadcenter.google.com/">My Ad Center</a> to turn off personalised Google ads. For participating third parties, visit <a href="https://optout.aboutads.info/">YourAdChoices</a>. These settings do not remove all ads. Where a consent prompt is provided, you can review the vendors and change your choices through its privacy settings. Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses data on partner sites</a> and see <a href="https://support.google.com/adsense/answer/94149">Google’s list of certified ad networks</a>.</p>
      <p>Ads are separate from our guides. An advertisement is not a government application form or a guarantee of benefits. Use the official department links in each guide.</p>
      <div id="advertising-pa" lang="pa">
        <h2>ਗੂਗਲ ਐਡਸੈਂਸ ਅਤੇ ਇਸ਼ਤਿਹਾਰਾਂ ਬਾਰੇ ਤੁਹਾਡੀ ਚੋਣ</h2>
        <p>ਫਾਰਮ, ਤਿਆਰੀ ਵਾਲੀ ਪੀਡੀਐੱਫ ਜਾਂ ਪੋਰਟਲ ਦਾ ਲਿੰਕ ਖੋਲ੍ਹਣ ਵੇਲੇ ਗੂਗਲ ਐਨਾਲਿਟਿਕਸ ਨੂੰ ਸਕੀਮ ਦਾ ਨਾਂ, ਲਿੰਕ ਦੀ ਕਿਸਮ ਅਤੇ ਪੰਨੇ ਦੀ ਭਾਸ਼ਾ ਭੇਜੀ ਜਾ ਸਕਦੀ ਹੈ। ਇਸ ਰਿਕਾਰਡ ਵਿੱਚ ਫਾਰਮ ਦੇ ਜਵਾਬ ਸ਼ਾਮਲ ਨਹੀਂ ਹੁੰਦੇ। ਤੁਸੀਂ ਬ੍ਰਾਊਜ਼ਰ ਦੀਆਂ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਕੂਕੀਜ਼ ਰੋਕ ਜਾਂ ਮਿਟਾ ਸਕਦੇ ਹੋ।</p>
        <p>ਜਿੱਥੇ ਅਸੀਂ ਗੂਗਲ ਐਡਸੈਂਸ ਰਾਹੀਂ ਇਸ਼ਤਿਹਾਰ ਵਿਖਾਉਂਦੇ ਹਾਂ, ਉੱਥੇ ਗੂਗਲ ਅਤੇ ਹੋਰ ਇਸ਼ਤਿਹਾਰ ਕੰਪਨੀਆਂ ਕੂਕੀਜ਼, ਆਈਪੀ ਪਤੇ, ਡਿਵਾਈਸ ਦੀ ਪਛਾਣ ਅਤੇ ਇਸ ਜਾਂ ਹੋਰ ਵੈੱਬਸਾਈਟਾਂ ਉੱਤੇ ਤੁਹਾਡੀਆਂ ਫੇਰੀਆਂ ਦੀ ਜਾਣਕਾਰੀ ਵਰਤ ਸਕਦੀਆਂ ਹਨ। ਇਸ ਨਾਲ ਇਸ਼ਤਿਹਾਰ ਵਿਖਾਉਣ, ਉਨ੍ਹਾਂ ਦਾ ਅਸਰ ਮਾਪਣ ਤੇ ਧੋਖਾਧੜੀ ਰੋਕਣ ਵਿੱਚ ਮਦਦ ਮਿਲਦੀ ਹੈ। ਤੁਹਾਡੀ ਚੋਣ ਅਤੇ ਜਿੱਥੇ ਲੋੜ ਹੋਵੇ ਤੁਹਾਡੀ ਸਹਿਮਤੀ ਅਨੁਸਾਰ ਗੂਗਲ ਅਤੇ ਉਸ ਦੇ ਭਾਈਵਾਲ ਪਿਛਲੀਆਂ ਫੇਰੀਆਂ ਦੇ ਆਧਾਰ ਉੱਤੇ ਤੁਹਾਡੀ ਦਿਲਚਸਪੀ ਮੁਤਾਬਕ ਇਸ਼ਤਿਹਾਰ ਵਿਖਾ ਸਕਦੇ ਹਨ। ਆਮ ਇਸ਼ਤਿਹਾਰਾਂ ਲਈ ਵੀ ਦੁਹਰਾਅ ਘਟਾਉਣ, ਅਸਰ ਮਾਪਣ ਅਤੇ ਦੁਰਵਰਤੋਂ ਰੋਕਣ ਵਾਸਤੇ ਕੂਕੀਜ਼ ਵਰਤੀਆਂ ਜਾ ਸਕਦੀਆਂ ਹਨ।</p>
        <p>ਆਪਣੀ ਦਿਲਚਸਪੀ ਅਨੁਸਾਰ ਇਸ਼ਤਿਹਾਰ ਬੰਦ ਕਰਨ ਲਈ ਗੂਗਲ ਦੇ <a href="https://myadcenter.google.com/">My Ad Center</a> ਜਾਂ ਹੋਰ ਹਿੱਸਾ ਲੈਣ ਵਾਲੀਆਂ ਕੰਪਨੀਆਂ ਲਈ <a href="https://optout.aboutads.info/">YourAdChoices</a> ਉੱਤੇ ਜਾਓ। ਇਸ ਨਾਲ ਸਾਰੇ ਇਸ਼ਤਿਹਾਰ ਬੰਦ ਨਹੀਂ ਹੁੰਦੇ। ਜਿੱਥੇ ਸਹਿਮਤੀ ਦਾ ਸੁਨੇਹਾ ਮਿਲਦਾ ਹੈ ਉੱਥੇ ਗੋਪਨੀਯਤਾ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਕੰਪਨੀਆਂ ਵੇਖ ਕੇ ਆਪਣੀ ਚੋਣ ਬਦਲ ਸਕਦੇ ਹੋ। <a href="https://policies.google.com/technologies/partner-sites">ਗੂਗਲ ਜਾਣਕਾਰੀ ਕਿਵੇਂ ਵਰਤਦਾ ਹੈ</a> ਅਤੇ <a href="https://support.google.com/adsense/answer/94149">ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਇਸ਼ਤਿਹਾਰ ਨੈੱਟਵਰਕਾਂ ਦੀ ਸੂਚੀ</a> ਵੇਖੋ।</p>
        <p>ਇਸ਼ਤਿਹਾਰ ਸਰਕਾਰੀ ਫਾਰਮ ਜਾਂ ਲਾਭ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਹੈ। ਅਰਜ਼ੀ ਲਈ ਲੇਖ ਵਿੱਚ ਦਿੱਤੇ ਸਰਕਾਰੀ ਵਿਭਾਗ ਦੇ ਲਿੰਕ ਵਰਤੋ।</p>
      </div>
    </section>

    <h2>Sharing and disclosure</h2>
    <p>We do not sell personal information. Information may be processed by service providers that host, secure or support the website and email service. It may also be disclosed when reasonably necessary to comply with law, respond to valid legal process, protect users or investigate fraud and security threats.</p>

    <h2>External websites</h2>
    <p>Scheme guides link to government and other external websites. Their privacy practices are controlled by their operators and are not covered by this policy. Review the destination website&apos;s privacy notice before submitting personal information.</p>

    <h2>Retention and security</h2>
    <p>We retain correspondence only as long as reasonably needed for the enquiry, corrections record, security or legal obligations. Reasonable safeguards are used, but no internet transmission or storage system can be guaranteed completely secure.</p>

    <h2>Your choices and questions</h2>
    <p>You may ask about personal information you have directly provided to us or request deletion where retention is not required for security, legal or legitimate operational reasons. Email <a href="mailto:info@punjabschemes.com">info@punjabschemes.com</a>. We may need enough information to verify and locate the relevant correspondence.</p>

    <h2>Children&apos;s privacy</h2>
    <p>This website provides general information and is not designed to collect personal information from children. A parent or guardian should contact us if they believe a child has sent personal information to the website.</p>

    <h2>Policy changes</h2>
    <p>We may update this policy when the website, service providers or legal requirements change. The revised date will appear at the top of this page. Material changes should be reviewed before continuing to use newly introduced features.</p>
  </article>;
}
