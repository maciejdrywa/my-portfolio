import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import ScrollStack, { ScrollStackItem } from "@/components/ScrollStack";
import { GithubIcon } from "@/components/icons";
import { BlurFade } from "@/components/ui/blur-fade";
import { projects, type Project } from "@/data/projects";
import { format, getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { BLUR_FADE_DELAY } from "@/lib/animation";
import { cn } from "@/lib/utils";

const focusRing =
	"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const projectLink = cn(
	"inline-flex min-h-10 items-center gap-2 rounded-sm text-sm font-medium text-foreground transition-colors hover:text-muted-foreground",
	focusRing,
);

function ProjectCard({ project, texts }: { project: Project; texts: Dictionary["projects"] }) {
	const { title, description } = texts.items[project.id];
	const ReleaseIcon = project.release?.type === "download" ? Download : ArrowUpRight;

	return (
		<article className="grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
			<div className="flex flex-col">
				<p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
					{project.year} · {texts.kinds[project.kind]}
				</p>
				<h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
				<p className="mt-3 leading-relaxed text-foreground/80">{description}</p>

				<ul aria-label={texts.technologies} className="mt-5 flex flex-wrap gap-2">
					{project.tech.map((tech) => (
						<li key={tech} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
							{tech}
						</li>
					))}
				</ul>

				<div className="mt-4 flex flex-wrap gap-x-6">
					{project.repo && (
						<a
								href={project.repo}
								target="_blank"
								rel="noopener noreferrer"
								data-analytics-event="project_link_click"
								data-analytics-project={project.id}
								data-analytics-link="github"
								className={projectLink}
							>
							<GithubIcon className="size-[18px]" />
							{texts.links.github}
						</a>
					)}
					{project.release && (
						<a
								href={project.release.href}
								target="_blank"
								rel="noopener noreferrer"
								data-analytics-event="project_link_click"
								data-analytics-project={project.id}
								data-analytics-link={project.release.type}
								className={projectLink}
							>
							<ReleaseIcon aria-hidden="true" className="size-[18px]" />
							{texts.links[project.release.type]}
						</a>
					)}
				</div>
			</div>

			{project.image ? (
				<Image
					src={project.image.src}
					width={project.image.width}
					height={project.image.height}
					alt={format(texts.imageAlt, { title })}
					sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 100vw"
					className="aspect-video w-full rounded-lg border border-border object-cover"
				/>
			) : (
				<div className="flex aspect-video w-full items-center justify-center rounded-lg border border-border bg-muted">
					<span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
						{texts.imagePlaceholder}
					</span>
				</div>
			)}
		</article>
	);
}

export default async function Projects() {
	const dict = await getDictionary();
	const texts = dict.projects;

	return (
		<section id="projects" className="pb-20 md:pb-28 lg:pb-32">
			<div className="mx-auto w-full max-w-6xl px-5 md:px-8">
				{/* Same header layout as the About section */}
				<div className="flex flex-col gap-6 border-t border-border pt-10 md:pt-12 lg:flex-row lg:gap-12 xl:gap-16">
					<BlurFade inView className="lg:w-[280px] lg:shrink-0 xl:w-[320px]">
						<h2 className="text-3xl font-semibold tracking-tight text-foreground">{dict.sections.projects}</h2>
					</BlurFade>
					<BlurFade inView delay={BLUR_FADE_DELAY}>
						<p className="max-w-2xl text-lg leading-relaxed text-foreground/80 md:text-xl">{texts.intro}</p>
					</BlurFade>
				</div>

				<ScrollStack
					useWindowScroll
					smoothScroll={false}
					stackPosition="96px"
					itemDistance={64}
					itemStackDistance={20}
					itemScale={0.04}
					baseScale={0.88}
					dimAmount={0.12}
					holdDistance={120}
					className="mt-10 md:mt-12"
				>
					{projects.map((project) => (
						<ScrollStackItem key={project.id}>
							<BlurFade inView>
								<ProjectCard project={project} texts={texts} />
							</BlurFade>
						</ScrollStackItem>
					))}
				</ScrollStack>
			</div>
		</section>
	);
}
