// Client-side analytics helpers: consent storage and event reporting.
// Nothing here talks to Google unless the visitor granted consent and gtag.js was loaded.

export type ConsentState = "granted" | "denied" | "unset" | "unknown";

const CONSENT_KEY = "analytics-consent";

declare global {
	interface Window {
		dataLayer?: unknown[];
		gtag?: (...args: unknown[]) => void;
	}
}

const listeners = new Set<() => void>();

export function subscribeToConsent(onChange: () => void): () => void {
	listeners.add(onChange);
	window.addEventListener("storage", onChange);
	return () => {
		listeners.delete(onChange);
		window.removeEventListener("storage", onChange);
	};
}

export function getConsent(): ConsentState {
	try {
		const stored = localStorage.getItem(CONSENT_KEY);
		return stored === "granted" || stored === "denied" ? stored : "unset";
	} catch {
		// Storage can be blocked; treat it as "no consent yet" so analytics never starts silently
		return "unset";
	}
}

// On the server the choice is not known; "unknown" keeps the banner out of the prerendered HTML
export const getServerConsent = (): ConsentState => "unknown";

// "unset" removes the stored choice, so the banner asks again (used by the "Cookie settings" button)
export function setConsent(state: Exclude<ConsentState, "unknown">): void {
	try {
		if (state === "unset") localStorage.removeItem(CONSENT_KEY);
		else localStorage.setItem(CONSENT_KEY, state);
	} catch {
		// Nothing to persist; the choice applies until the page is closed
	}
	listeners.forEach((listener) => listener());
}

// Removes the Google Analytics cookies (_ga, _ga_<id>) after consent is withdrawn
export function clearAnalyticsCookies(): void {
	for (const cookie of document.cookie.split(";")) {
		const name = cookie.split("=")[0].trim();
		if (name === "_ga" || name.startsWith("_ga_")) {
			document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
		}
	}
}

export type AnalyticsEventName = "email_click" | "cv_download" | "project_link_click";

// Parameters are limited to non-personal values (placement on the page, project id, link type)
export type AnalyticsEventParams = Record<string, string>;

export function trackEvent(name: AnalyticsEventName, params: AnalyticsEventParams = {}): void {
	if (typeof window.gtag !== "function") return;
	window.gtag("event", name, params);
}
