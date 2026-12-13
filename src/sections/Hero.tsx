import Image from "next/image";
import siteData from "@/data/site";
import BackspaceText from "@/components/BackspaceText";
import { BlurFade } from "@/components/ui/blur-fade";
import { BLUR_FADE_DELAY } from "@/lib/animation";
import { format, getDictionary } from "@/i18n/get-dictionary";

const paragraphClass = "max-w-2xl text-lg leading-relaxed text-foreground/80 md:text-xl";

export default async function Hero() {
	const { photo, name } = siteData;
	const { prefix, roles, portraitAlt, paragraphs } = (await getDictionary()).hero;

	return (
		<section id="hero" className="flex min-h-svh items-center">
			<div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-5 md:px-8 lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
				{photo && (
					<BlurFade
						delay={BLUR_FADE_DELAY}
						className="w-[clamp(180px,60vw,260px)] shrink-0 self-center md:w-60 lg:w-[280px] lg:self-auto xl:w-[320px]"
					>
						<Image
							src={photo.src}
							width={photo.width}
							height={photo.height}
							alt={format(portraitAlt, { name })}
							loading="eager"
							fetchPriority="high"
							sizes="(min-width: 1280px) 320px, (min-width: 1024px) 280px, (min-width: 768px) 240px, (max-width: 360px) 180px, (max-width: 460px) 50vw, 230px"
							className="block h-auto w-full object-contain [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
						/>
					</BlurFade>
				)}

				<div className="w-full min-w-0 lg:w-auto lg:flex-1">
					<BlurFade delay={BLUR_FADE_DELAY * 2} className="@container w-full">
						<div
							style={{ fontSize: "min(3.75rem, calc(100cqw / 12.6))" }}
							className="relative leading-[1.15] font-semibold tracking-tight whitespace-nowrap text-foreground"
						>
							{/* Invisible copies of every phrase reserve space so the layout does not jump while typing */}
							<span aria-hidden="true" className="grid">
								{roles.map((role) => (
									<span key={role} className="invisible col-start-1 row-start-1">
										{prefix} {role}
									</span>
								))}
							</span>

							<BackspaceText
								as="h1"
								before={prefix}
								words={roles}
								typeSpeed={80}
								deleteSpeed={40}
								pause={2200}
								wordClassName="text-foreground"
								className="absolute inset-0"
							/>
						</div>
					</BlurFade>

					{paragraphs.map((paragraph, index) => (
						<BlurFade key={index} delay={BLUR_FADE_DELAY * (3 + index)} className={index === 0 ? "mt-6" : "mt-4"}>
							<p className={paragraphClass}>{paragraph}</p>
						</BlurFade>
					))}
				</div>
			</div>
		</section>
	);
}
