import Image from "next/image";
import Link from "next/link";
import { serviceGuides } from "@/lib/service-guides";

export function ServiceGuideCards({ category, language = "en" }: {
  category?: string;
  language?: "en" | "pa";
}) {
  return serviceGuides.filter(guide => !category || guide.category === category).map(guide => (
    <article key={guide.slug} className="scheme-card" lang={language}>
      <Link className="scheme-card-image" href={`${language === "pa" ? "/pa" : ""}/guides/${guide.slug}`}>
        <Image src={`/images/guides/${guide.slug}.webp`} alt={guide[language].alt} width={1200} height={675} unoptimized />
      </Link>
      <div className="scheme-card-content">
        <h3><Link href={`${language === "pa" ? "/pa" : ""}/guides/${guide.slug}`}>{guide[language].title}</Link></h3>
        <p>{guide[language].description}</p>
      </div>
    </article>
  ));
}
