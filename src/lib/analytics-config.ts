import siteData from "@/data/site";

// GA4 measurement IDs look like "G-XXXXXXXXXX"; the strict pattern also keeps the value safe inside an inline script
const MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,20}$/;

export interface AnalyticsConfig {
	measurementId: string;
	// GA4 debug_mode: events show up in DebugView. Only ever true during an explicit local test
	debug: boolean;
}

// Server-only decision whether analytics exists on this deployment at all.
// Returns undefined when the site must run without analytics: no ID, a Vercel preview deployment,
// no privacy policy to link from the consent banner, or development without the explicit local-test flag.
//
// Local test: run `next dev` with NEXT_PUBLIC_ANALYTICS_LOCAL_TEST=true. Consent is still required
// and the privacy policy requirement is not skipped.
export function getAnalyticsConfig(): AnalyticsConfig | undefined {
	const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
	if (!id || !MEASUREMENT_ID_PATTERN.test(id)) return undefined;

	// Preview deployments are never measured, whatever the flags say
	if (process.env.VERCEL_ENV === "preview") return undefined;
	if (!siteData.privacyPolicyUrl) return undefined;

	const isProduction = process.env.NODE_ENV === "production";
	const localTest = !isProduction && process.env.NEXT_PUBLIC_ANALYTICS_LOCAL_TEST === "true";
	if (!isProduction && !localTest) return undefined;

	return { measurementId: id, debug: localTest };
}
