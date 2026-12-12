import type { MetadataRoute } from "next";
import siteData from "@/data/site";

// Bump when the page content changes; a build-time `new Date()` would change on every deploy
const LAST_MODIFIED = "2026-12-12";

// The portfolio is a single page; its sections are anchors, which crawlers treat as the same URL
export default function sitemap(): MetadataRoute.Sitemap {
	return [{ url: siteData.url, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1 }];
}
