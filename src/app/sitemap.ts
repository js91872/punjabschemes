import { serviceGuides } from "@/lib/service-guides";
import type { MetadataRoute } from "next";
import { schemes } from "@/lib/schemes";
import { siteConfig } from "@/lib/site";
import { categoryConfig, categorySlugFor } from "@/lib/categories";
import { punjabiSchemeSlugs } from "@/lib/punjabi-schemes";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/schemes",
    "/about",
    "/editorial-policy",
    "/contact",
    "/disclaimer",
    "/privacy-policy",
    "/terms-of-use",
  ];

  const categories = Object.keys(categoryConfig).filter((slug) =>
    schemes.some((scheme) => categorySlugFor(scheme.category) === slug),
  );

  const punjabiSlugs = new Set(punjabiSchemeSlugs);
  const languageAlternates = (englishPath: string, punjabiPath: string) => ({
    languages: {
      "en-IN": `${siteConfig.url}${englishPath}`,
      "pa-IN": `${siteConfig.url}${punjabiPath}`,
      "x-default": `${siteConfig.url}${englishPath}`,
    },
  });

  return [
    ...["/guides/punjab-bocw-registration-renewal", "/pa/guides/punjab-bocw-registration-renewal"].map(path => ({
      url: siteConfig.url + path,
      alternates: languageAlternates("/guides/punjab-bocw-registration-renewal", "/pa/guides/punjab-bocw-registration-renewal"),
    })),
    ...serviceGuides.flatMap(({ slug }) => {
      const en = `/guides/${slug}`;
      return [en, `/pa${en}`].map(path => ({
        url: siteConfig.url + path,
        alternates: languageAlternates(en, `/pa${en}`),
      }));
    }),
    ...pages.map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.6,
      ...(path === "" ? { alternates: languageAlternates("", "/pa") } : {}),
    })),

    ...["/guides/punjab-sakhi-yojana-online-registration", "/pa/guides/punjab-sakhi-yojana-online-registration"].map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "weekly" as const,
      alternates: languageAlternates("/guides/punjab-sakhi-yojana-online-registration", "/pa/guides/punjab-sakhi-yojana-online-registration"),
    })),

    ...["/guides/punjab-ration-card-status", "/pa/guides/punjab-ration-card-status"].map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "weekly" as const,
      alternates: languageAlternates("/guides/punjab-ration-card-status", "/pa/guides/punjab-ration-card-status"),
    })),

    ...["/guides/meri-rasoi-scheme-punjab", "/pa/guides/meri-rasoi-scheme-punjab"].map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "weekly" as const,
      alternates: languageAlternates("/guides/meri-rasoi-scheme-punjab", "/pa/guides/meri-rasoi-scheme-punjab"),
    })),
    ...["/guides/sanman-rashi-december-2026", "/pa/guides/sanman-rashi-december-2026"].map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "weekly" as const,
      alternates: languageAlternates("/guides/sanman-rashi-december-2026", "/pa/guides/sanman-rashi-december-2026"),
    })),
    ...["/guides/sanman-rashi-payment-not-received", "/pa/guides/sanman-rashi-payment-not-received"].map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "weekly" as const,
      alternates: languageAlternates("/guides/sanman-rashi-payment-not-received", "/pa/guides/sanman-rashi-payment-not-received"),
    })),
    ...categories.map((slug) => ({
      url: `${siteConfig.url}/categories/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    ...schemes.map(({ slug }) => ({
      url: `${siteConfig.url}/schemes/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      ...(punjabiSlugs.has(slug) ? { alternates: languageAlternates(`/schemes/${slug}`, `/pa/schemes/${slug}`) } : {}),
    })),

    {
      url: `${siteConfig.url}/pa`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: languageAlternates("", "/pa"),
    },

    ...punjabiSchemeSlugs.map((slug) => ({
      url: `${siteConfig.url}/pa/schemes/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: languageAlternates(`/schemes/${slug}`, `/pa/schemes/${slug}`),
    })),
  ];
}
