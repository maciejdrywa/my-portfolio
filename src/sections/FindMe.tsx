import { BlurFade } from "@/components/ui/blur-fade";
import siteData from "@/data/site";
import { getDictionary } from "@/i18n/get-dictionary";
import { BLUR_FADE_DELAY } from "@/lib/animation";

const focusRing =
	"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

// Dot grid from the theme's muted color, so it works in both themes. The mask fades it out towards the edges.
const dotBackground =
	"bg-[radial-gradient(color-mix(in_oklab,var(--muted-foreground)_40%,transparent)_1px,transparent_1px)] bg-size-[24px_24px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]";

export default async function FindMe() {
	const dict = await getDictionary();
	// Socials without a link or an icon (e.g. YouTube for now) are not shown
	const profiles = siteData.socials.flatMap((social) =>
		social.href && social.icon ? [{ ...social, href: social.href, Icon: social.icon }] : [],
	);

	return (
		<section id="find-me" className="pb-20 md:pb-28 lg:pb-32">
			<div className="mx-auto w-full max-w-6xl px-5 md:px-8">
				<div className="relative isolate overflow-hidden border-y border-border">
					<div aria-hidden="true" className={`absolute inset-0 -z-10 ${dotBackground}`} />

					<div className="flex flex-col items-center px-4 py-16 text-center md:py-24">
						<BlurFade inView>
							<h2 className="text-3xl font-semibold tracking-tight text-foreground">{dict.findMe.title}</h2>
						</BlurFade>

						<ul aria-label={dict.findMe.profiles} className="mt-6 flex flex-wrap justify-center gap-3">
							{profiles.map(({ id, href, Icon }, index) => (
								<li key={id}>
									<BlurFade inView delay={BLUR_FADE_DELAY * (index + 1)}>
										<a
											href={href}
											target="_blank"
											rel="noopener noreferrer"
											className={`inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-background px-4 font-mono text-sm text-foreground transition-colors hover:bg-muted ${focusRing}`}
										>
											<Icon className="size-4" />
											{dict.socials[id]}
										</a>
									</BlurFade>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}
