import type { Dictionary } from "@/i18n/get-dictionary";

export interface NavigationLink {
	// Key of the label in the dictionary's `sections` group
	id: keyof Dictionary["sections"];
	href: string;
}

export const sectionsLinks: NavigationLink[] = [
	{ id: "about", href: "#about" },
	{ id: "projects", href: "#projects" },
	{ id: "experience", href: "#experience" },
	{ id: "contact", href: "#contact" },
];
