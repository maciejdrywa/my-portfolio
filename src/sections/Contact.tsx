import type { ComponentType } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { buttonVariants } from "@/components/ui/button";
import siteData from "@/data/site";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { BLUR_FADE_DELAY } from "@/lib/animation";
import { cn } from "@/lib/utils";

// Which of the two intro texts from the dictionary is shown
const INTRO_VARIANT: keyof Dictionary["contact"]["intros"] = "internship";

const focusRing =
	"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

interface ContactEntry {
	id: string;
	icon: ComponentType<{ className?: string }>;
	label: string;
	value: string;
	// Entries without a link (e.g. the location) are rendered as plain text
	href?: string;
	// Profiles on other sites open in a new tab
	external?: boolean;
}

// "github.com/user" instead of "https://github.com/user/", so the value is short enough to read at a glance
function formatProfileUrl(href: string): string {
	const { host, pathname } = new URL(href);
	return `${host.replace(/^www\./, "")}${pathname.replace(/\/$/, "")}`;
}

function getEntries(dict: Dictionary): ContactEntry[] {
	const entries: ContactEntry[] = [];

	if (siteData.email) {
		entries.push({
			id: "email",
			icon: Mail,
			label: dict.contact.emailLabel,
			value: siteData.email,
			href: `mailto:${siteData.email}`,
		});
	}

	// Socials without a link or an icon (e.g. YouTube for now) are not shown
	for (const { id, href, icon } of siteData.socials) {
		if (!href || !icon) continue;
		entries.push({ id, icon, label: dict.socials[id], value: formatProfileUrl(href), href, external: true });
	}

	if (siteData.location) {
		entries.push({ id: "location", icon: MapPin, label: dict.contact.locationLabel, value: siteData.location });
	}

	return entries;
}

function ContactRow({ entry }: { entry: ContactEntry }) {
	const Icon = entry.icon;
	const rowClass = "flex min-h-14 items-center gap-4 py-4";

	const content = (
		<>
			<Icon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
			<span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-baseline sm:gap-4">
				<span className="font-medium text-foreground sm:w-28 sm:shrink-0">{entry.label}</span>
				<span className="truncate text-muted-foreground">{entry.value}</span>
			</span>
		</>
	);

	if (!entry.href) return <div className={rowClass}>{content}</div>;

	return (
		<a
			href={entry.href}
			{...(entry.id === "email" && {
				"data-analytics-event": "email_click",
				"data-analytics-location": "contact_list",
			})}
			{...(entry.external && { target: "_blank", rel: "noopener noreferrer" })}
			className={cn(rowClass, "rounded-sm transition-colors hover:text-muted-foreground", focusRing)}
		>
			{content}
			<ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
		</a>
	);
}

export default async function Contact() {
	const dict = await getDictionary();
	const entries = getEntries(dict);

	return (
		<section id="contact" className="pb-20 md:pb-28 lg:pb-32">
			<div className="mx-auto w-full max-w-6xl px-5 md:px-8">
				{/* Same two-column layout as the About, Projects and Experience sections */}
				<div className="flex flex-col gap-6 border-t border-border pt-10 md:pt-12 lg:flex-row lg:gap-12 xl:gap-16">
					<BlurFade inView className="lg:w-[280px] lg:shrink-0 xl:w-[320px]">
						<h2 className="text-3xl font-semibold tracking-tight text-foreground">{dict.sections.contact}</h2>
						<p className="mt-4 text-foreground/80">{dict.contact.intros[INTRO_VARIANT]}</p>

						{siteData.email && (
							<a
								href={`mailto:${siteData.email}`}
								data-analytics-event="email_click"
								data-analytics-location="contact_cta"
								className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-6 min-h-10 px-4")}
							>
								<Mail aria-hidden="true" />
								{dict.contact.cta}
							</a>
						)}
					</BlurFade>

					<ul className="max-w-2xl min-w-0 flex-1">
						{entries.map((entry, index) => (
							<li key={entry.id} className="border-t border-border last:border-b">
								<BlurFade inView delay={BLUR_FADE_DELAY * index}>
									<ContactRow entry={entry} />
								</BlurFade>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
