import { ArrowUp } from "lucide-react";
import { CookieSettingsButton } from "@/components/ConsentBanner";
import siteData from "@/data/site";
import { getDictionary } from "@/i18n/get-dictionary";

const focusRing =
	"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

// Hardcoded on purpose: with Cache Components the current date cannot be read while the page is prerendered
const COPYRIGHT_YEAR = 2026;

export default async function Footer({ showCookieSettings = false }: { showCookieSettings?: boolean }) {
	const dict = await getDictionary();

	return (
		<footer className="border-t border-border">
			<div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-6 text-sm text-muted-foreground md:px-8">
				<p>
					© {COPYRIGHT_YEAR} {siteData.name}
				</p>
				{showCookieSettings && <CookieSettingsButton label={dict.analytics.cookieSettings} />}
				<a
					href="#hero"
					className={`inline-flex min-h-10 items-center gap-2 rounded-sm transition-colors hover:text-foreground ${focusRing}`}
				>
					{dict.footer.backToTop}
					<ArrowUp aria-hidden="true" className="size-4" />
				</a>
			</div>
		</footer>
	);
}
