import type { Dictionary } from "@/i18n/get-dictionary";

type ExperienceTexts = Dictionary["experience"];

export interface ExperienceEntry {
	// Key of the texts in the dictionary's `experience.items` group
	id: keyof ExperienceTexts["items"];
	kind: keyof ExperienceTexts["kinds"];
	// Years
	start: number;
	// Omitted for an ongoing entry, which is shown as "Present"
	end?: number;
}

// Placeholder data for development, newest first
export const experience: ExperienceEntry[] = [
    {
        id: "itInfrastructureTechnician2025",
        kind: "work",
        start: 2025,
        end: 2025,
    },
    {
        id: "itInfrastructureTechnician2024",
        kind: "work",
        start: 2024,
        end: 2024,
    },
    {
        id: "beng",
        kind: "education",
        start: 2024,
    },
];
