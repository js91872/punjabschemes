"use client";

type Resource = { label: string; labelPa: string; url: string };

type FormResources = {
  mode: "form" | "formless";
  primary: Resource;
  portal?: Resource;
  note: string;
  notePa: string;
};

const connect: Resource = {
  label: "Apply through Punjab Connect",
  labelPa: "Punjab Connect ਰਾਹੀਂ ਅਰਜ਼ੀ ਦਿਓ",
  url: "https://connect.punjab.gov.in/",
};

const resources: Record<string, FormResources> = {
  "aashirwad-scheme-punjab": {
    mode: "form",
    primary: { label: "View official Aashirwad form PDF (2017)", labelPa: "ਅਧਿਕਾਰਤ ਆਸ਼ੀਰਵਾਦ ਫਾਰਮ PDF ਵੇਖੋ (2017)", url: "https://punjab.gov.in/wp-content/uploads/2020/05/Aashirwad-Scheme.pdf" },
    portal: { label: "Open current Aashirwad application portal", labelPa: "ਮੌਜੂਦਾ ਆਸ਼ੀਰਵਾਦ ਅਰਜ਼ੀ ਪੋਰਟਲ ਖੋਲ੍ਹੋ", url: "https://ashirwad.punjab.gov.in/" },
    note: "This government PDF is from 2017 and mentions an older benefit amount. The application portal has the latest steps and details.",
    notePa: "ਇਹ ਸਰਕਾਰੀ PDF 2017 ਦੀ ਹੈ ਅਤੇ ਇਸ ਵਿੱਚ ਪੁਰਾਣੀ ਲਾਭ ਰਕਮ ਦਿੱਤੀ ਗਈ ਹੈ। ਅਰਜ਼ੀ ਦੇ ਮੌਜੂਦਾ ਕਦਮ ਅਤੇ ਵੇਰਵੇ ਪੋਰਟਲ ਉੱਤੇ ਵੇਖੋ।",
  },
  "construction-worker-scholarship-punjab": {
    mode: "form",
    primary: { label: "View official BOCW scholarship Form 34 PDF (2017)", labelPa: "ਅਧਿਕਾਰਤ BOCW ਸਕਾਲਰਸ਼ਿਪ ਫਾਰਮ 34 PDF ਵੇਖੋ (2017)", url: "https://punjab.gov.in/wp-content/uploads/2020/05/Application-for-Scholarship-Scheme-Form-No-34.pdf" },
    portal: { label: "Check the Punjab BOCW Board", labelPa: "ਪੰਜਾਬ BOCW ਬੋਰਡ ਦੀ ਜਾਣਕਾਰੀ ਵੇਖੋ", url: "https://bocw.punjab.gov.in/" },
    note: "Form 34 dates from 2017. The BOCW Board can confirm the current submission method and certificate list.",
    notePa: "ਫਾਰਮ 34 ਸਾਲ 2017 ਦਾ ਹੈ। ਮੌਜੂਦਾ ਜਮ੍ਹਾਂ ਕਰਨ ਦਾ ਤਰੀਕਾ ਅਤੇ ਸਰਟੀਫਿਕੇਟਾਂ ਦੀ ਸੂਚੀ BOCW ਬੋਰਡ ਤੋਂ ਪੁਸ਼ਟ ਕਰੋ।",
  },
  "construction-worker-shagun-scheme-punjab": {
    mode: "form",
    primary: { label: "View official BOCW Shagun Form 35 PDF", labelPa: "ਅਧਿਕਾਰਤ BOCW ਸ਼ਗਨ ਫਾਰਮ 35 PDF ਵੇਖੋ", url: "https://bocw.punjab.gov.in/userfiles/file/shagun%20Form%2035%20updated.pdf" },
    portal: { label: "Check the Punjab BOCW Board", labelPa: "ਪੰਜਾਬ BOCW ਬੋਰਡ ਦੀ ਜਾਣਕਾਰੀ ਵੇਖੋ", url: "https://bocw.punjab.gov.in/" },
    note: "The BOCW Board can confirm where to submit Form 35 and which documents to attach.",
    notePa: "ਫਾਰਮ 35 ਕਿੱਥੇ ਜਮ੍ਹਾਂ ਕਰਨਾ ਹੈ ਅਤੇ ਕਿਹੜੇ ਦਸਤਾਵੇਜ਼ ਲਾਉਣੇ ਹਨ, ਇਸ ਦੀ ਪੁਸ਼ਟੀ BOCW ਬੋਰਡ ਤੋਂ ਕਰੋ।",
  },
  "construction-worker-maternity-benefit-punjab": {
    mode: "form",
    primary: { label: "View official BOCW maternity Form 46 PDF (2017)", labelPa: "ਅਧਿਕਾਰਤ BOCW ਮੈਟਰਨਿਟੀ ਫਾਰਮ 46 PDF ਵੇਖੋ (2017)", url: "https://punjab.gov.in/wp-content/uploads/2020/05/Application-for-Maternity-Benefit-scheme-Form-No-46.pdf" },
    portal: { label: "Check the Punjab BOCW Board", labelPa: "ਪੰਜਾਬ BOCW ਬੋਰਡ ਦੀ ਜਾਣਕਾਰੀ ਵੇਖੋ", url: "https://bocw.punjab.gov.in/" },
    note: "Form 46 dates from 2017. Check the BOCW Board for the latest benefit details and submission method.",
    notePa: "ਫਾਰਮ 46 ਸਾਲ 2017 ਦਾ ਹੈ। ਲਾਭ ਦੇ ਨਵੇਂ ਵੇਰਵੇ ਅਤੇ ਜਮ੍ਹਾਂ ਕਰਨ ਦਾ ਤਰੀਕਾ BOCW ਬੋਰਡ ਤੋਂ ਵੇਖੋ।",
  },
  "construction-worker-tools-kit-punjab": {
    mode: "form",
    primary: { label: "View official BOCW Tool Kit Form 47 PDF (2017)", labelPa: "ਅਧਿਕਾਰਤ BOCW ਟੂਲ ਕਿੱਟ ਫਾਰਮ 47 PDF ਵੇਖੋ (2017)", url: "https://punjab.gov.in/wp-content/uploads/2020/05/Tools-Kit-Scheme-Form-No-47.pdf" },
    portal: { label: "Check the Punjab BOCW Board", labelPa: "ਪੰਜਾਬ BOCW ਬੋਰਡ ਦੀ ਜਾਣਕਾਰੀ ਵੇਖੋ", url: "https://bocw.punjab.gov.in/" },
    note: "Form 47 dates from 2017. Check the BOCW Board for current training and reimbursement details.",
    notePa: "ਫਾਰਮ 47 ਸਾਲ 2017 ਦਾ ਹੈ। ਟ੍ਰੇਨਿੰਗ ਅਤੇ ਰੀਇੰਬਰਸਮੈਂਟ ਦੇ ਮੌਜੂਦਾ ਵੇਰਵੇ BOCW ਬੋਰਡ ਤੋਂ ਵੇਖੋ।",
  },
  "national-family-benefit-scheme-punjab": {
    mode: "form",
    primary: { label: "View official National Family Benefit form PDF (2017)", labelPa: "ਅਧਿਕਾਰਤ ਨੈਸ਼ਨਲ ਫੈਮਿਲੀ ਬੈਨਿਫਿਟ ਫਾਰਮ PDF ਵੇਖੋ (2017)", url: "https://punjab.gov.in/wp-content/uploads/2020/05/NationalFamilyBenefitScheme.pdf" },
    portal: connect,
    note: "The available form dates from 2017. The District Social Security Officer can confirm the form and application route used today.",
    notePa: "ਉਪਲਬਧ ਫਾਰਮ ਸਾਲ 2017 ਦਾ ਹੈ। ਅੱਜ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਫਾਰਮ ਅਤੇ ਅਰਜ਼ੀ ਦਾ ਤਰੀਕਾ ਜ਼ਿਲ੍ਹਾ ਸਮਾਜਿਕ ਸੁਰੱਖਿਆ ਅਫ਼ਸਰ ਤੋਂ ਪੁਸ਼ਟ ਕਰੋ।",
  },
  "old-age-pension-punjab": {
    mode: "formless",
    primary: { label: "View current old age pension service PDF (2025)", labelPa: "ਮੌਜੂਦਾ ਬੁਢਾਪਾ ਪੈਨਸ਼ਨ ਸੇਵਾ PDF ਵੇਖੋ (2025)", url: "https://punjab.gov.in/wp-content/uploads/2025/09/Old-Age-Pension-Scheme.pdf" },
    portal: connect,
    note: "Punjab's 2025 service sheet directs applicants to Punjab Connect, a Sewa Kendra or its doorstep service. It says no separate form is needed.",
    notePa: "ਪੰਜਾਬ ਦੀ 2025 ਦੀ ਸੇਵਾ PDF ਮੁਤਾਬਕ Punjab Connect, ਸੇਵਾ ਕੇਂਦਰ ਜਾਂ ਘਰ-ਘਰ ਸੇਵਾ ਰਾਹੀਂ ਅਰਜ਼ੀ ਦਿਓ। ਵੱਖਰਾ ਫਾਰਮ ਨਹੀਂ ਚਾਹੀਦਾ।",
  },
  "widow-destitute-pension-punjab": {
    mode: "formless",
    primary: { label: "View current widow pension service PDF (2025)", labelPa: "ਮੌਜੂਦਾ ਵਿਧਵਾ ਪੈਨਸ਼ਨ ਸੇਵਾ PDF ਵੇਖੋ (2025)", url: "https://punjab.gov.in/wp-content/uploads/2025/09/Widow-Destitute-pension-scheme.pdf" },
    portal: connect,
    note: "Punjab's 2025 service sheet says no separate form is needed. The certificates depend on the applicant's circumstances.",
    notePa: "ਪੰਜਾਬ ਦੀ 2025 ਦੀ ਸੇਵਾ PDF ਮੁਤਾਬਕ ਵੱਖਰਾ ਫਾਰਮ ਨਹੀਂ ਚਾਹੀਦਾ। ਸਰਟੀਫਿਕੇਟ ਬਿਨੈਕਾਰ ਦੀ ਸਥਿਤੀ ਅਨੁਸਾਰ ਹਨ।",
  },
  "dependent-children-pension-punjab": {
    mode: "formless",
    primary: { label: "View current dependent children pension service PDF (2025)", labelPa: "ਮੌਜੂਦਾ ਆਸ਼ਰਿਤ ਬੱਚਿਆਂ ਦੀ ਪੈਨਸ਼ਨ ਸੇਵਾ PDF ਵੇਖੋ (2025)", url: "https://punjab.gov.in/wp-content/uploads/2025/09/Dependent-children-pension-scheme.pdf" },
    portal: connect,
    note: "Punjab's 2025 service sheet says no separate form is needed. It lists different documents for a mother, father or guardian.",
    notePa: "ਪੰਜਾਬ ਦੀ 2025 ਦੀ ਸੇਵਾ PDF ਮੁਤਾਬਕ ਵੱਖਰਾ ਫਾਰਮ ਨਹੀਂ ਚਾਹੀਦਾ। ਮਾਂ, ਪਿਤਾ ਜਾਂ ਸਰਪ੍ਰਸਤ ਲਈ ਵੱਖਰੇ ਦਸਤਾਵੇਜ਼ ਦਿੱਤੇ ਗਏ ਹਨ।",
  },
  "disabled-person-pension-punjab": {
    mode: "formless",
    primary: { label: "View current disability pension service PDF (2025)", labelPa: "ਮੌਜੂਦਾ ਦਿਵਿਆਂਗ ਪੈਨਸ਼ਨ ਸੇਵਾ PDF ਵੇਖੋ (2025)", url: "https://punjab.gov.in/wp-content/uploads/2025/09/Disabled-Person-Pension-scheme.pdf" },
    portal: connect,
    note: "Punjab's 2025 service sheet says no separate form is needed. See it for accepted disability evidence and application routes.",
    notePa: "ਪੰਜਾਬ ਦੀ 2025 ਦੀ ਸੇਵਾ PDF ਮੁਤਾਬਕ ਵੱਖਰਾ ਫਾਰਮ ਨਹੀਂ ਚਾਹੀਦਾ। ਅਪੰਗਤਾ ਦੇ ਸਬੂਤ ਅਤੇ ਅਰਜ਼ੀ ਦੇ ਤਰੀਕੇ ਇਸ ਵਿੱਚ ਵੇਖੋ।",
  },
};

export function SchemeFormResources({ slug, documents, locale = "en" }: { slug: string; documents: string[]; locale?: "en" | "pa" }) {
  const resource = resources[slug];
  if (!resource) return null;
  const pa = locale === "pa";
  const track = (resourceType: string) => {
    const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
    analytics.gtag?.("event", "scheme_form_resource_click", { scheme_slug: slug, resource_type: resourceType, language: locale });
  };

  return (
    <section className="scheme-form-resources" aria-label={pa ? "ਫਾਰਮ ਅਤੇ ਦਸਤਾਵੇਜ਼" : "Forms and documents"}>
      <p className="eyebrow green">{pa ? "ਫਾਰਮ ਅਤੇ ਦਸਤਾਵੇਜ਼" : "Forms and documents"}</p>
      <h2>{pa ? "ਫਾਰਮ PDF ਅਤੇ ਦਸਤਾਵੇਜ਼" : "Forms and document checklist"}</h2>
      <p className="scheme-form-status">
        {resource.mode === "formless"
          ? (pa ? "ਇਸ ਸੇਵਾ ਲਈ ਵੱਖਰਾ ਫਾਰਮ ਨਹੀਂ ਚਾਹੀਦਾ" : "This service does not need a separate form")
          : (pa ? "ਅਧਿਕਾਰਤ ਫਾਰਮ PDF ਇੱਥੇ ਵੇਖੋ" : "Get the official form PDF")}
      </p>
      <p>{pa ? resource.notePa : resource.note}</p>
      <div className="scheme-form-links">
        <a className="button" href={resource.primary.url} target="_blank" rel="noopener noreferrer" onClick={() => track("official_pdf")}>{pa ? resource.primary.labelPa : resource.primary.label} ↗</a>
        {resource.mode === "form" && <a className="text-link" href={`/forms/${slug}-preparation-pack.pdf`} download onClick={() => track("preparation_pdf")}>{pa ? "ਮੁਫ਼ਤ ਤਿਆਰੀ PDF (ਅੰਗਰੇਜ਼ੀ) ਡਾਊਨਲੋਡ ਕਰੋ" : "Download free preparation PDF"} ↓</a>}
        {resource.portal && <a className="text-link" href={resource.portal.url} target="_blank" rel="noopener noreferrer" onClick={() => track("official_portal")}>{pa ? resource.portal.labelPa : resource.portal.label} ↗</a>}
      </div>
      <details>
        <summary>{pa ? "ਤਿਆਰ ਕਰਨ ਵਾਲੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਸੂਚੀ" : "Documents to prepare — checklist"}</summary>
        <ul>{documents.map((document) => <li key={document}>{document}</li>)}</ul>
      </details>
      <p className="scheme-form-footnote">{pa ? "ਅਧਿਕਾਰਤ ਫਾਰਮ ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਮੁਫ਼ਤ ਮਿਲਦੇ ਹਨ।" : "Official forms are available free on government websites."}</p>
    </section>
  );
}
