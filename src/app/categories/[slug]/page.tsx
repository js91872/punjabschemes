import { serviceGuides } from "@/lib/service-guides";
import { ServiceGuideCards } from "@/components/service-guide-cards";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SchemeCard } from "@/components/scheme-card";
import { categoryConfig, type CategorySlug, categorySlugFor } from "@/lib/categories";
import { schemes } from "@/lib/schemes";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return Object.keys(categoryConfig).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryConfig[slug as CategorySlug];
  return category ? { title: category.title, description: category.description, alternates: { canonical: `/categories/${slug}` } } : {};
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryConfig[slug as CategorySlug];
  if (!category) notFound();
  const services = serviceGuides.filter(guide => guide.category === slug);
  const matchingSchemes = schemes.filter((scheme) => categorySlugFor(scheme.category) === slug);
  const structuredData = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
    { "@type": "ListItem", position: 2, name: category.name, item: `${siteConfig.url}/categories/${slug}` },
  ] };
  return (
    <div className="container section category-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>›</span><span>{category.name}</span></nav>
      <p className="eyebrow green">Scheme category</p><h1>{category.title}</h1><p className="lead">{category.intro}</p>
      {slug === "construction-workers" && <section>
        <h2>Which Punjab BOCW status do you need?</h2>
        <p>In Punjab Kirti Sahayak, open BOCW and choose the option that matches your receipt. The <a className="text-link" href="https://cdnbbsr.s3waas.gov.in/s3f8bf09f5fceaea80e1f864a1b48938bf/uploads/2021/09/2025051340.pdf#page=95">NIC Punjab illustrated guide (PDF, page 95)</a> shows these options. The current screen may differ.</p>
        <ul>
          <li><strong>Worker or labour card</strong> — choose Registration Status to check membership. For an approaching expiry, see <Link className="text-link" href="/guides/punjab-bocw-registration-renewal">registration and renewal instructions</Link>.</li>
          <li><strong>Benefit application</strong> — choose Check Status for Beneficiary Schemes. Match the scheme and application date to the receipt. For education claims, see <Link className="text-link" href="/schemes/construction-worker-scholarship-punjab">scholarship status by academic session</Link>.</li>
          <li><strong>DiGi Punjab receipt</strong> — use the Application ID with <a className="text-link" href="https://digi.punjab.gov.in/applicationDetail">Track Service</a>. Keep the worker number for membership enquiries.</li>
        </ul>
      </section>}
      {matchingSchemes.length === 0 ? <div className="empty-state">Verified guides are coming soon. We do not publish a scheme until its official source and current status have been checked.</div> : <>
        <section><h2>Compare verified guides</h2><div className="comparison-wrap"><table className="comparison-table"><thead><tr><th>Scheme or service</th><th>Who it may help</th><th>Guide</th></tr></thead><tbody>{matchingSchemes.map((scheme) => <tr key={scheme.slug}><td>{scheme.name}</td><td>{scheme.beneficiaries}</td><td><Link className="text-link" href={`/schemes/${scheme.slug}`}>View guide →</Link></td></tr>)}{services.map(guide => (
          <tr key={guide.slug}><td>{guide.en.title}</td><td>{guide.en.description}</td>
            <td><Link className="text-link" href={`/guides/${guide.slug}`}>View guide →</Link></td></tr>
        ))}</tbody></table></div></section>
        <section><h2>Detailed {category.name.toLowerCase()} guides</h2><div className="scheme-grid">{matchingSchemes.map((scheme) => <SchemeCard scheme={scheme} key={scheme.slug} />)}<ServiceGuideCards category={slug} /></div></section>
        {slug === "pensions" ? (
          <section className="category-explainer">
            <h2>Are you checking an application or a missed payment?</h2>
            <p>For a new application, keep the acknowledgement number, submission date and name of the office that accepted it. Ask whether any documents or verification are pending. If both schemes appear relevant, ask the office which application fits your circumstances before filing twice.</p>
            <p>If payments have already started, note the last credit date and the missing month. Ask the pension office whether that month’s payment was released. If it was, request the transaction reference so your bank can trace it. Keep bank statements private.</p>
          </section>
        ) : <section className="category-explainer"><h2>How to use these guides</h2><p>Open the guide that best matches your circumstances, read every eligibility condition and prepare the listed documents before starting an application. Benefit amounts and thresholds can change, so each article identifies its official source and review date. PunjabSchemes.com provides independent guidance; the responsible department makes the final decision.</p></section>}
      </>}
    </div>
  );
}
