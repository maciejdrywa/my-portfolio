import LogoLoop from "@/components/LogoLoop";
import { BlurFade } from "@/components/ui/blur-fade";
import { technologies } from "@/data/technologies";
import { getDictionary } from "@/i18n/get-dictionary";
import { BLUR_FADE_DELAY } from "@/lib/animation";

export default async function About() {
	const dict = await getDictionary();
	const { technologiesLabel, intro, outro } = dict.about;
	// Position in the reveal sequence: heading (0), intro paragraphs, logo loop, outro paragraphs
	const loopIndex = intro.length + 1;

	return (
		<section id="about" className="pb-20 md:pb-28 lg:pb-32">
			<div className="mx-auto w-full max-w-6xl px-5 md:px-8">
				<div className="flex flex-col gap-6 border-t border-border pt-10 md:pt-12 lg:flex-row lg:gap-12 xl:gap-16">
					{/* Same width as the hero portrait, so the text lines up with the hero text */}
					<BlurFade inView className="lg:w-[280px] lg:shrink-0 xl:w-[320px]">
						<h2 className="text-3xl font-semibold tracking-tight text-foreground">{dict.sections.about}</h2>
					</BlurFade>

					<div className="max-w-2xl min-w-0 space-y-5 text-lg leading-relaxed text-foreground/80 md:text-xl">
						{intro.map((paragraph, index) => (
							<BlurFade key={index} inView delay={BLUR_FADE_DELAY * (index + 1)}>
								<p>{paragraph}</p>
							</BlurFade>
						))}

						<BlurFade inView delay={BLUR_FADE_DELAY * loopIndex} className="py-2 text-foreground">
							<LogoLoop
								items={technologies}
								ariaLabel={technologiesLabel}
								speed={40}
								logoHeight={32}
								gap={56}
								pauseOnHover
								fadeOut
							/>
						</BlurFade>

						{outro.map((paragraph, index) => (
							<BlurFade key={index} inView delay={BLUR_FADE_DELAY * (loopIndex + index + 1)}>
								<p>{paragraph}</p>
							</BlurFade>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
