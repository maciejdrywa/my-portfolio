import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import Contact from "@/sections/Contact";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildProfilePageJsonLd, serializeJsonLd } from "@/lib/structured-data";

export default async function Home() {
	const dict = await getDictionary();
	// Structured data that helps Google connect this site with the person's profiles
	const profilePageJsonLd = buildProfilePageJsonLd(dict.metadata.description);

	return (
		<main className="flex-1">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(profilePageJsonLd) }} />
			<Hero />
			<About />
			<Projects />
			<Experience />
			<Contact />
		</main>
	);
}
