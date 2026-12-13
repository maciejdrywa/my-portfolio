import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import Contact from "@/sections/Contact";
import FindMe from "@/sections/FindMe";
import siteData from "@/data/site";

// Structured data that helps Google connect this site with the person's profiles
const personJsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: siteData.name,
	url: siteData.url,
	...(siteData.photo && { image: `${siteData.url}${siteData.photo.src}` }),
	sameAs: siteData.socials.flatMap((social) => (social.href ? [social.href] : [])),
};

export default function Home() {
	return (
		<main className="flex-1">
			<script
				type="application/ld+json"
				// Escaping "<" prevents a value from closing the script tag early
				dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
			/>
			<Hero />
			<About />
			<Projects />
			<Experience />
			<Contact />
			<FindMe />
		</main>
	);
}
