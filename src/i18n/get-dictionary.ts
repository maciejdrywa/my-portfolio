import type en from "./dictionaries/en.json";
import { getLocale, type Locale } from "./config";

// The English dictionary defines the shape every other language must follow
export type Dictionary = typeof en;

// Dictionaries are loaded lazily, so only the current language is ever imported.
// Use only in Server Components; pass the needed strings to Client Components as props.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
	en: () => import("./dictionaries/en.json").then((module) => module.default),
};

export async function getDictionary(): Promise<Dictionary> {
	return dictionaries[await getLocale()]();
}

// Replaces `{key}` placeholders, e.g. format("Portrait of {name}", { name: "Maciej" })
export function format(template: string, values: Record<string, string>): string {
	return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
