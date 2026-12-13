import { Building2, CalendarDays, Download } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { buttonVariants } from "@/components/ui/button";
import { experience, type ExperienceEntry } from "@/data/experience";
import siteData from "@/data/site";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { BLUR_FADE_DELAY } from "@/lib/animation";
import { cn } from "@/lib/utils";

function ExperienceItem({ entry, texts }: { entry: ExperienceEntry; texts: Dictionary["experience"] }) {
	const { role, organization, description } = texts.items[entry.id];

	return (
		<>
			<div className="flex flex-wrap items-center gap-x-3 gap-y-1">
				<h3 className="text-lg font-semibold tracking-tight">{role}</h3>
				<span className="rounded-full border border-border px-3 py-0.5 text-xs text-muted-foreground">
					{texts.kinds[entry.kind]}
				</span>
			</div>

			<p className="mt-2 leading-relaxed text-foreground/80">{description}</p>

			<div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
				<span className="inline-flex items-center gap-2">
					<Building2 aria-hidden="true" className="size-4" />
					{organization}
				</span>
				<span className="inline-flex items-center gap-2">
					<CalendarDays aria-hidden="true" className="size-4" />
					{entry.start} – {entry.end ?? texts.present}
				</span>
			</div>
		</>
	);
}

export default async function Experience() {
	const dict = await getDictionary();
	const texts = dict.experience;

	return (
		<section id="experience" className="pb-20 md:pb-28 lg:pb-32">
			<div className="mx-auto w-full max-w-6xl px-5 md:px-8">
				{/* Same two-column layout as the header of the About and Projects sections */}
				<div className="flex flex-col gap-6 border-t border-border pt-10 md:pt-12 lg:flex-row lg:gap-12 xl:gap-16">
					<BlurFade inView className="lg:w-[280px] lg:shrink-0 xl:w-[320px]">
						<h2 className="text-3xl font-semibold tracking-tight text-foreground">{dict.sections.experience}</h2>
						<p className="mt-4 text-foreground/80">{texts.intro}</p>

						{siteData.cvPath && (
							<a
								href={siteData.cvPath}
								download
								data-analytics-event="cv_download"
								data-analytics-location="experience"
								className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-6 min-h-10 px-4")}
							>
								<Download aria-hidden="true" />
								{texts.downloadCv}
							</a>
						)}
					</BlurFade>

					<ul className="max-w-2xl min-w-0 flex-1">
						{experience.map((entry, index) => (
							<li key={entry.id} className="border-t border-border py-6 first:border-t-0 first:pt-0 lg:last:pb-0">
								<BlurFade inView delay={BLUR_FADE_DELAY * index}>
									<ExperienceItem entry={entry} texts={texts} />
								</BlurFade>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
