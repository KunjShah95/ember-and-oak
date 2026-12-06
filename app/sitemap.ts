import type { MetadataRoute } from "next";
import { ARTICLES_BY_DATE, SITE_URL } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = ARTICLES_BY_DATE[0]?.updated ?? ARTICLES_BY_DATE[0]?.published;
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/journal`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...ARTICLES_BY_DATE.map((a) => ({
      url: `${SITE_URL}/journal/${a.id}`,
      lastModified: a.updated ?? a.published,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
