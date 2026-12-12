import Image from "next/image";
import siteData from "@/data/site";
import BackspaceText from "@/components/BackspaceText";

const prefix = "I'm";

const roles = ["Maciek", "a software engineer", "a full-stack developer", "a mobile app developer"];

const paragraphClass = "max-w-2xl text-lg leading-relaxed text-foreground/80 md:text-xl";

export default function Hero() {
	const { photo, name } = siteData;

	return (
		<section className="flex min-h-svh items-center">
			<div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-5 md:px-8 lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
				{photo && (
					<div className="w-[clamp(180px,60vw,260px)] shrink-0 self-center md:w-60 lg:w-[280px] lg:self-auto xl:w-[320px]">
						<Image
							src={photo.src}
							width={photo.width}
							height={photo.height}
							alt={`Portrait of ${name}`}
							loading="eager"
							fetchPriority="high"
							sizes="(min-width: 1280px) 320px, (min-width: 1024px) 280px, (min-width: 768px) 240px, (max-width: 360px) 180px, (max-width: 460px) 50vw, 230px"
							className="block h-auto w-full [mask-image:linear-gradient(#000_0%_72%,transparent_100%)]"
						/>
					</div>
				)}

				<div className="w-full min-w-0 lg:w-auto lg:flex-1">
					<div className="@container w-full">
						<div
							style={{ fontSize: "min(3.75rem, calc(100cqw / 12.6))" }}
							className="relative leading-[1.15] font-semibold tracking-tight whitespace-nowrap text-foreground"
						>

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
					</div>

					<p className={`mt-6 ${paragraphClass}`}>
						I&apos;m a third-year Computer Science student at Gdańsk University of Technology, based in Gdańsk,
						Poland.
					</p>
					<p className={`mt-4 ${paragraphClass}`}>
						I build web and mobile applications and explore how AI and machine learning can turn ideas into
						useful products.
					</p>
				</div>
			</div>
		</section>
	);
}
