import siteData from "@/data/site";

// "Maciej Drywa - Software Engineer & Full-Stack Developer"; shared by <title>, og:title and the JSON-LD name
export function getPageTitle(): string {
	return `${siteData.name} - ${siteData.headline}`;
}

// Stable identifiers let other structured data (and crawlers) refer to the same entities
const PERSON_ID = `${siteData.url}/#person`;
const PROFILE_PAGE_ID = `${siteData.url}/#profilepage`;

// Only confirmed data from siteData: name, url, photo and existing social profiles
export function buildProfilePageJsonLd(description: string) {
	return {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		"@id": PROFILE_PAGE_ID,
		url: siteData.url,
		name: getPageTitle(),
		description,
		inLanguage: "en",
		dateModified: siteData.lastModified,
		mainEntity: {
			"@type": "Person",
			"@id": PERSON_ID,
			name: siteData.name,
			url: siteData.url,
			...(siteData.photo && { image: `${siteData.url}${siteData.photo.src}` }),
			sameAs: siteData.socials.flatMap((social) => (social.href ? [social.href] : [])),
		},
	};
}

// Escaping "<" prevents a value from closing the <script> tag early
export function serializeJsonLd(data: unknown): string {
	return JSON.stringify(data).replace(/</g, "\\u003c");
}
