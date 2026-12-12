// Supported languages. To add a new one later:
// 1. Create `dictionaries/<locale>.json` with the same shape as `en.json`
//    (TypeScript reports any missing key).
// 2. Add the locale to `locales` below and to `dictionaries` in `get-dictionary.ts`.
// 3. Move `app/layout.tsx` and `app/page.tsx` into `app/[lang]/`, add `generateStaticParams`
//    (required by `cacheComponents`), and make `getLocale()` read `lang` from `next/root-params`.
export const locales = ["en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// The single place that decides the current language. For now it is always the default.
export async function getLocale(): Promise<Locale> {
	return defaultLocale;
}
