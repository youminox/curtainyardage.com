import type { MetadataRoute } from "next";
import { SITE_URL, getAllArticles } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = [
    "",
    "/guides/",
    "/reviews/",
    "/privacy-policy/",
    "/terms-of-service/",
    "/affiliate-disclosure/",
    "/carlos-eden-lingan-borja/",
    "/legal-notice/",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1.0 : 0.7,
  }));

  const articles = getAllArticles().map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: new Date(a.updatedAt || now),
    changeFrequency: "monthly" as const,
    priority: a.type === "transactional" ? 0.9 : 0.8,
  }));

  return [...staticPages, ...articles];
}
