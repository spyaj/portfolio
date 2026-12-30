import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://www.pramodjoshi.com.np";
  const lastModified = new Date("2026-12-30T00:00:00.000Z");

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/Pramod_Joshi_General_Resume.pdf`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
