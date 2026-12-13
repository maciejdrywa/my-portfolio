"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import {
	clearAnalyticsCookies,
	getConsent,
	getServerConsent,
	subscribeToConsent,
	trackEvent,
	type AnalyticsEventName,
} from "@/lib/analytics";

const EVENT_NAMES: readonly AnalyticsEventName[] = ["email_click", "cv_download", "project_link_click"];

// Elements opt in with data attributes, e.g. data-analytics-event="email_click" data-analytics-location="navbar".
// Only these non-personal values are sent, never the link target (which can be an email address).
function readEventFromElement(element: HTMLElement) {
	const name = element.dataset.analyticsEvent as AnalyticsEventName;
	if (!EVENT_NAMES.includes(name)) return undefined;

	const params: Record<string, string> = {};
	if (element.dataset.analyticsLocation) params.location = element.dataset.analyticsLocation;
	if (element.dataset.analyticsProject) params.project_id = element.dataset.analyticsProject;
	if (element.dataset.analyticsLink) params.link_type = element.dataset.analyticsLink;
	return { name, params };
}

interface AnalyticsProps {
	measurementId: string;
	// Sends events to GA4 DebugView; true only during an explicit local test
	debug?: boolean;
}

export default function Analytics({ measurementId, debug = false }: AnalyticsProps) {
	const consent = useSyncExternalStore(subscribeToConsent, getConsent, getServerConsent);
	const granted = consent === "granted";

	// Withdrawn consent: stop collection in the already loaded tag and drop its cookies
	useEffect(() => {
		if (granted) return;
		window.gtag?.("consent", "update", { analytics_storage: "denied" });
		if (consent === "denied" || consent === "unset") clearAnalyticsCookies();
	}, [granted, consent]);

	useEffect(() => {
		if (!granted) return;

		const onClick = (event: MouseEvent) => {
			const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-analytics-event]") : null;
			const payload = target && readEventFromElement(target);
			if (payload) trackEvent(payload.name, payload.params);
		};

		document.addEventListener("click", onClick);
		return () => document.removeEventListener("click", onClick);
	}, [granted]);

	if (!granted) return null;

	return (
		<>
			<Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
			{/* The page is a single route and anchors are not navigations, so the one automatic page_view is enough */}
			<Script id="ga-init" strategy="afterInteractive">
				{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'update', { analytics_storage: 'granted' });
gtag('js', new Date());
gtag('config', '${measurementId}'${debug ? ", { debug_mode: true }" : ""});`}
			</Script>
		</>
	);
}
