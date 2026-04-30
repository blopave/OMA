import type { MetadataRoute } from "next";
import { PROPERTIES } from "@/data/properties";

const BASE_URL = "https://omakasas.com.ar";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/propiedades`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...PROPERTIES.map((p) => ({
      url: `${BASE_URL}/propiedades/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
