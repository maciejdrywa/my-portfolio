"use client";

import { useSyncExternalStore } from "react";
import { buttonVariants } from "@/components/ui/button";
import { getConsent, getServerConsent, setConsent, subscribeToConsent } from "@/lib/analytics";
import type { Dictionary } from "@/i18n/get-dictionary";
import { cn } from "@/lib/utils";

const focusRing =
	"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

type AnalyticsTexts = Dictionary["analytics"];

interface ConsentBannerProps {
	texts: AnalyticsTexts;
	privacyPolicyUrl: string;
}

// Fixed to the bottom of the viewport, so showing it never shifts the page layout.
// It renders only after hydration, once the stored choice is known.
export function ConsentBanner({ texts, privacyPolicyUrl }: ConsentBannerProps) {
	const consent = useSyncExternalStore(subscribeToConsent, getConsent, getServerConsent);
	if (consent !== "unset") return null;

	return (
		<section
			aria-label={texts.bannerLabel}
			className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl flex-col gap-4 rounded-lg border border-border bg-background p-4 text-sm shadow-lg sm:flex-row sm:items-center"
		>
			<p className="flex-1 text-foreground/80">
				{texts.message}{" "}
				<a href={privacyPolicyUrl} className={cn("rounded-sm underline underline-offset-4", focusRing)}>
					{texts.privacyPolicy}
				</a>
			</p>
			<div className="flex shrink-0 gap-2">
				<button type="button" onClick={() => setConsent("denied")} className={buttonVariants({ variant: "outline" })}>
					{texts.decline}
				</button>
				<button type="button" onClick={() => setConsent("granted")} className={buttonVariants()}>
					{texts.accept}
				</button>
			</div>
		</section>
	);
}

// Lets visitors change their mind later; as easy to reach as the original choice
export function CookieSettingsButton({ label }: { label: string }) {
	return (
		<button
			type="button"
			onClick={() => setConsent("unset")}
			className={cn("inline-flex min-h-10 items-center rounded-sm transition-colors hover:text-foreground", focusRing)}
		>
			{label}
		</button>
	);
}
