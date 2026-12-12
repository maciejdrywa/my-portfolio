import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";

export default function Home() {
	return (
		<main className="flex-1">
			<Hero />
			<About />
			<Projects />
		</main>
	);
}
