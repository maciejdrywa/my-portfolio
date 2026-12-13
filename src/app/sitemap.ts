import type { MetadataRoute } from "next";
import siteData from "@/data/site";

// The portfolio is a single page; its sections are anchors, which crawlers treat as the same URL
export default function sitemap(): MetadataRoute.Sitemap {
	return [{ url: siteData.url, lastModified: siteData.lastModified, changeFrequency: "monthly", priority: 1 }];
}
