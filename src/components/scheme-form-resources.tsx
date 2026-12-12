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
    note: "The government-hosted PDF was last revised in August 2017 and includes an older benefit amount. Use it for reference only; follow the current portal's form, amount, deadline and document instructions when applying.",
    notePa: "ਸਰਕਾਰੀ PDF ਦੀ ਆਖਰੀ ਸੋਧ ਅਗਸਤ 2017 ਵਿੱਚ ਹੋਈ ਸੀ ਅਤੇ ਇਸ ਵਿੱਚ ਪੁਰਾਣੀ ਲਾਭ ਰਕਮ ਹੈ। ਇਸ ਨੂੰ ਸਿਰਫ਼ ਹਵਾਲੇ ਲਈ ਵੇਖੋ; ਅਰਜ਼ੀ ਦਿੰਦੇ ਸਮੇਂ ਮੌਜੂਦਾ ਪੋਰਟਲ ਦੇ ਫਾਰਮ, ਰਕਮ, ਆਖਰੀ ਮਿਤੀ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਹਦਾਇਤਾਂ ਮੰਨੋ।",
  },
  "construction-worker-scholarship-punjab": {
    mode: "form",
    primary: { label: "View official BOCW scholarship Form 34 PDF (2017)", labelPa: "ਅਧਿਕਾਰਤ BOCW ਸਕਾਲਰਸ਼ਿਪ ਫਾਰਮ 34 PDF ਵੇਖੋ (2017)", url: "https://punjab.gov.in/wp-content/uploads/2020/05/Application-for-Scholarship-Scheme-Form-No-34.pdf" },
    portal: { label: "Check the Punjab BOCW Board", labelPa: "ਪੰਜਾਬ BOCW ਬੋਰਡ ਦੀ ਜਾਣਕਾਰੀ ਵੇਖੋ", url: "https://bocw.punjab.gov.in/" },
    note: "Form 34 was last revised in October 2017. Confirm the current application channel, required certificates and contribution status with the Board before submitting a printed form.",
    notePa: "ਫਾਰਮ 34 ਦੀ ਆਖਰੀ ਸੋਧ ਅਕਤੂਬਰ 2017 ਵਿੱਚ ਹੋਈ ਸੀ। ਛਪਿਆ ਫਾਰਮ ਜਮ੍ਹਾਂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਬੋਰਡ ਤੋਂ ਮੌਜੂਦਾ ਅਰਜ਼ੀ ਦਾ ਤਰੀਕਾ, ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਯੋਗਦਾਨ ਦੀ ਸਥਿਤੀ ਪੁਸ਼ਟ ਕਰੋ।",
  },
  "construction-worker-shagun-scheme-punjab": {
    mode: "form",
    primary: { label: "View official BOCW Shagun Form 35 PDF", labelPa: "ਅਧਿਕਾਰਤ BOCW ਸ਼ਗਨ ਫਾਰਮ 35 PDF ਵੇਖੋ", url: "https://bocw.punjab.gov.in/userfiles/file/shagun%20Form%2035%20updated.pdf" },
    portal: { label: "Check the Punjab BOCW Board", labelPa: "ਪੰਜਾਬ BOCW ਬੋਰਡ ਦੀ ਜਾਣਕਾਰੀ ਵੇਖੋ", url: "https://bocw.punjab.gov.in/" },
    note: "Check the Board's current submission route and supporting documents before completing Form 35.",
    notePa: "ਫਾਰਮ 35 ਭਰਨ ਤੋਂ ਪਹਿਲਾਂ ਬੋਰਡ ਤੋਂ ਮੌਜੂਦਾ ਜਮ੍ਹਾਂ ਕਰਨ ਦਾ ਤਰੀਕਾ ਅਤੇ ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼ ਪੁਸ਼ਟ ਕਰੋ।",
  },
  "construction-worker-maternity-benefit-punjab": {
    mode: "form",
    primary: { label: "View official BOCW maternity Form 46 PDF (2017)", labelPa: "ਅਧਿਕਾਰਤ BOCW ਮੈਟਰਨਿਟੀ ਫਾਰਮ 46 PDF ਵੇਖੋ (2017)", url: "https://punjab.gov.in/wp-content/uploads/2020/05/Application-for-Maternity-Benefit-scheme-Form-No-46.pdf" },
    portal: { label: "Check the Punjab BOCW Board", labelPa: "ਪੰਜਾਬ BOCW ਬੋਰਡ ਦੀ ਜਾਣਕਾਰੀ ਵੇਖੋ", url: "https://bocw.punjab.gov.in/" },
    note: "This form was last revised in October 2017. Confirm current benefit rules, deadlines and submission channel before filing.",
    notePa: "ਇਸ ਫਾਰਮ ਦੀ ਆਖਰੀ ਸੋਧ ਅਕਤੂਬਰ 2017 ਵਿੱਚ ਹੋਈ ਸੀ। ਅਰਜ਼ੀ ਤੋਂ ਪਹਿਲਾਂ ਮੌਜੂਦਾ ਲਾਭ ਨਿਯਮ, ਆਖਰੀ ਮਿਤੀ ਅਤੇ ਜਮ੍ਹਾਂ ਕਰਨ ਦਾ ਤਰੀਕਾ ਪੁਸ਼ਟ ਕਰੋ।",
  },
  "construction-worker-tools-kit-punjab": {
    mode: "form",
    primary: { label: "View official BOCW Tool Kit Form 47 PDF (2017)", labelPa: "ਅਧਿਕਾਰਤ BOCW ਟੂਲ ਕਿੱਟ ਫਾਰਮ 47 PDF ਵੇਖੋ (2017)", url: "https://punjab.gov.in/wp-content/uploads/2020/05/Tools-Kit-Scheme-Form-No-47.pdf" },
    portal: { label: "Check the Punjab BOCW Board", labelPa: "ਪੰਜਾਬ BOCW ਬੋਰਡ ਦੀ ਜਾਣਕਾਰੀ ਵੇਖੋ", url: "https://bocw.punjab.gov.in/" },
    note: "Form 47 was last revised in October 2017. Confirm current training, purchase and reimbursement requirements with the Board before applying.",
    notePa: "ਫਾਰਮ 47 ਦੀ ਆਖਰੀ ਸੋਧ ਅਕਤੂਬਰ 2017 ਵਿੱਚ ਹੋਈ ਸੀ। ਅਰਜ਼ੀ ਤੋਂ ਪਹਿਲਾਂ ਬੋਰਡ ਤੋਂ ਟ੍ਰੇਨਿੰਗ, ਖਰੀਦ ਅਤੇ ਰੀਇੰਬਰਸਮੈਂਟ ਦੀਆਂ ਮੌਜੂਦਾ ਸ਼ਰਤਾਂ ਪੁਸ਼ਟ ਕਰੋ।",
  },
  "national-family-benefit-scheme-punjab": {
    mode: "form",
    primary: { label: "View official National Family Benefit form PDF (2017)", labelPa: "ਅਧਿਕਾਰਤ ਨੈਸ਼ਨਲ ਫੈਮਿਲੀ ਬੈਨਿਫਿਟ ਫਾਰਮ PDF ਵੇਖੋ (2017)", url: "https://punjab.gov.in/wp-content/uploads/2020/05/NationalFamilyBenefitScheme.pdf" },
    portal: connect,
    note: "The available form was revised in August 2017. Ask the District Social Security Officer which application route and version is accepted now.",
    notePa: "ਉਪਲਬਧ ਫਾਰਮ ਦੀ ਸੋਧ ਅਗਸਤ 2017 ਵਿੱਚ ਹੋਈ ਸੀ। ਜ਼ਿਲ੍ਹਾ ਸਮਾਜਿਕ ਸੁਰੱਖਿਆ ਅਫ਼ਸਰ ਤੋਂ ਪੁੱਛੋ ਕਿ ਹੁਣ ਕਿਹੜਾ ਫਾਰਮ ਅਤੇ ਅਰਜ਼ੀ ਦਾ ਤਰੀਕਾ ਮੰਨਿਆ ਜਾਂਦਾ ਹੈ।",
  },
  "old-age-pension-punjab": {
    mode: "formless",
    primary: { label: "View current old age pension service PDF (2025)", labelPa: "ਮੌਜੂਦਾ ਬੁਢਾਪਾ ਪੈਨਸ਼ਨ ਸੇਵਾ PDF ਵੇਖੋ (2025)", url: "https://punjab.gov.in/wp-content/uploads/2025/09/Old-Age-Pension-Scheme.pdf" },
    portal: connect,
    note: "The government's 2025 service sheet says no separate form is required. Apply through Punjab Connect, a Sewa Kendra or the listed doorstep service; older blank pension forms online may not be needed.",
    notePa: "ਸਰਕਾਰ ਦੀ 2025 ਦੀ ਸੇਵਾ PDF ਅਨੁਸਾਰ ਵੱਖਰਾ ਫਾਰਮ ਲੋੜੀਂਦਾ ਨਹੀਂ ਹੈ। Punjab Connect, ਸੇਵਾ ਕੇਂਦਰ ਜਾਂ ਦਰਸਾਈ ਘਰ-ਘਰ ਸੇਵਾ ਰਾਹੀਂ ਅਰਜ਼ੀ ਦਿਓ; ਇੰਟਰਨੈੱਟ ਉੱਤੇ ਪੁਰਾਣੇ ਖਾਲੀ ਫਾਰਮ ਦੀ ਲੋੜ ਨਹੀਂ ਵੀ ਹੋ ਸਕਦੀ।",
  },
  "widow-destitute-pension-punjab": {
    mode: "formless",
    primary: { label: "View current widow pension service PDF (2025)", labelPa: "ਮੌਜੂਦਾ ਵਿਧਵਾ ਪੈਨਸ਼ਨ ਸੇਵਾ PDF ਵੇਖੋ (2025)", url: "https://punjab.gov.in/wp-content/uploads/2025/09/Widow-Destitute-pension-scheme.pdf" },
    portal: connect,
    note: "The government's 2025 service sheet describes this as a form-less service. The supporting certificate depends on the applicant's circumstances.",
    notePa: "ਸਰਕਾਰ ਦੀ 2025 ਦੀ ਸੇਵਾ PDF ਅਨੁਸਾਰ ਇਹ ਬਿਨਾਂ ਵੱਖਰੇ ਫਾਰਮ ਵਾਲੀ ਸੇਵਾ ਹੈ। ਲੋੜੀਂਦਾ ਸਰਟੀਫਿਕੇਟ ਬਿਨੈਕਾਰ ਦੀ ਸਥਿਤੀ ਮੁਤਾਬਕ ਬਦਲਦਾ ਹੈ।",
  },
  "dependent-children-pension-punjab": {
    mode: "formless",
    primary: { label: "View current dependent children pension service PDF (2025)", labelPa: "ਮੌਜੂਦਾ ਆਸ਼ਰਿਤ ਬੱਚਿਆਂ ਦੀ ਪੈਨਸ਼ਨ ਸੇਵਾ PDF ਵੇਖੋ (2025)", url: "https://punjab.gov.in/wp-content/uploads/2025/09/Dependent-children-pension-scheme.pdf" },
    portal: connect,
    note: "The government's 2025 service sheet says no separate form is required. Check the different certificate requirements for a mother, father or guardian.",
    notePa: "ਸਰਕਾਰ ਦੀ 2025 ਦੀ ਸੇਵਾ PDF ਅਨੁਸਾਰ ਵੱਖਰਾ ਫਾਰਮ ਲੋੜੀਂਦਾ ਨਹੀਂ ਹੈ। ਮਾਂ, ਪਿਤਾ ਜਾਂ ਸਰਪ੍ਰਸਤ ਲਈ ਵੱਖਰੀਆਂ ਸਰਟੀਫਿਕੇਟ ਲੋੜਾਂ ਵੇਖੋ।",
  },
  "disabled-person-pension-punjab": {
    mode: "formless",
    primary: { label: "View current disability pension service PDF (2025)", labelPa: "ਮੌਜੂਦਾ ਦਿਵਿਆਂਗ ਪੈਨਸ਼ਨ ਸੇਵਾ PDF ਵੇਖੋ (2025)", url: "https://punjab.gov.in/wp-content/uploads/2025/09/Disabled-Person-Pension-scheme.pdf" },
    portal: connect,
    note: "The government's 2025 service sheet says no separate form is required. An older government form is available online, but confirm the current disability evidence and rules before applying.",
    notePa: "ਸਰਕਾਰ ਦੀ 2025 ਦੀ ਸੇਵਾ PDF ਅਨੁਸਾਰ ਵੱਖਰਾ ਫਾਰਮ ਲੋੜੀਂਦਾ ਨਹੀਂ ਹੈ। ਪੁਰਾਣਾ ਸਰਕਾਰੀ ਫਾਰਮ ਆਨਲਾਈਨ ਹੈ, ਪਰ ਅਰਜ਼ੀ ਤੋਂ ਪਹਿਲਾਂ ਮੌਜੂਦਾ ਅਪੰਗਤਾ ਸਬੂਤ ਅਤੇ ਨਿਯਮ ਪੁਸ਼ਟ ਕਰੋ।",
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
      <p className="eyebrow green">{pa ? "ਮੁਫ਼ਤ ਸਰਕਾਰੀ ਸਰੋਤ" : "Free government resources"}</p>
      <h2>{pa ? "ਫਾਰਮ PDF ਅਤੇ ਦਸਤਾਵੇਜ਼" : "Forms and document checklist"}</h2>
      <p className="scheme-form-status">
        {resource.mode === "formless"
          ? (pa ? "ਮੌਜੂਦਾ ਸੇਵਾ ਵਿੱਚ ਵੱਖਰਾ ਫਾਰਮ ਲੋੜੀਂਦਾ ਨਹੀਂ" : "No separate form required for the current service")
          : (pa ? "ਸਰਕਾਰੀ PDF ਉਪਲਬਧ ਹੈ — ਵਰਤੋਂ ਤੋਂ ਪਹਿਲਾਂ ਮੌਜੂਦਾ ਤਰੀਕਾ ਜਾਂਚੋ" : "Government PDF available — check the current application route")}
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
      <p className="scheme-form-footnote">{pa ? "PDF ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਉੱਤੇ ਖੁੱਲ੍ਹਦੀ ਹੈ। PunjabSchemes.com ਫਾਰਮ ਜਾਂ ਅਰਜ਼ੀ ਲਈ ਕੋਈ ਭੁਗਤਾਨ ਨਹੀਂ ਲੈਂਦੀ।" : "PDFs open on government websites. PunjabSchemes.com does not charge for forms or accept scheme applications."}</p>
    </section>
  );
}
