import LogoLoop from "@/components/LogoLoop";
import { technologies } from "@/data/technologies";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function About() {
	const dict = await getDictionary();
	const { technologiesLabel, intro, outro } = dict.about;

	return (
		<section id="about" className="pb-20 md:pb-28 lg:pb-32">
			<div className="mx-auto w-full max-w-6xl px-5 md:px-8">
				<div className="flex flex-col gap-6 border-t border-border pt-10 md:pt-12 lg:flex-row lg:gap-12 xl:gap-16">
					{/* Same width as the hero portrait, so the text lines up with the hero text */}
					<h2 className="text-3xl font-semibold tracking-tight text-foreground lg:w-[280px] lg:shrink-0 xl:w-[320px]">
						{dict.sections.about}
					</h2>

					<div className="max-w-2xl min-w-0 space-y-5 text-lg leading-relaxed text-foreground/80 md:text-xl">
						{intro.map((paragraph, index) => (
							<p key={index}>{paragraph}</p>
						))}

						<div className="py-2 text-foreground">
							<LogoLoop
								items={technologies}
								ariaLabel={technologiesLabel}
								speed={40}
								logoHeight={32}
								gap={56}
								pauseOnHover
								fadeOut
							/>
						</div>

						{outro.map((paragraph, index) => (
							<p key={index}>{paragraph}</p>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
