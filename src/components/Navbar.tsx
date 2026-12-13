import { Download, Mail } from "lucide-react";
import siteData from "@/data/site";
import { sectionsLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { getDictionary } from "@/i18n/get-dictionary";
import MobileNavbar from "@/components/MobileNavbar";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

const focusRing =
	"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const navLink = `inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground ${focusRing}`;

const themeButton = cn(navLink, "size-10 justify-center rounded-md");

export default async function Navbar() {
	const dict = await getDictionary();
	const t = dict.navbar;

	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-border blur-in-lg bg-background/75 backdrop-blur-2xl">
			<div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_auto_1fr] md:px-8">
				<a
					href="#hero"
					className={`justify-self-start rounded-sm font-semibold tracking-tight text-foreground ${focusRing}`}
				>
					{siteData.name}
				</a>

				<nav aria-label={t.mainNavigation} className="hidden md:block">
					<ul className="flex items-center gap-8">
						{sectionsLinks.map((section) => (
							<li key={section.id}>
								<a href={section.href} className={`${navLink} min-h-10 rounded-sm`}>
									{dict.sections[section.id]}
								</a>
							</li>
						))}
					</ul>
				</nav>

				<ul aria-label={t.contactAndProfiles} className="hidden items-center gap-1 justify-self-end md:flex">
					{siteData.email && (
						<li>
							<a
								href={`mailto:${siteData.email}`}
								data-analytics-event="email_click"
								data-analytics-location="navbar"
								aria-label={t.email}
								title={t.email}
								className={`${navLink} size-10 justify-center rounded-md`}
							>
								<Mail className="size-[18px]" aria-hidden="true" />
							</a>
						</li>
					)}
					{siteData.socials.map((social) => {
						const label = dict.socials[social.id];

						return (
							social.href && (
								<li key={social.id}>
									<a
										href={social.href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={label}
										title={label}
										className={`${navLink} size-10 justify-center rounded-md`}
									>
										{social.icon ? <social.icon className="size-[18px]" /> : label}
									</a>
								</li>
							)
						);
					})}
					{siteData.cvPath && (
						<>
							{siteData.socials.length > 0 && <li aria-hidden="true" className="mx-3 h-5 w-px bg-border" />}
							<li>
								<a
									href={siteData.cvPath}
									download
									data-analytics-event="cv_download"
									data-analytics-location="navbar"
									className={cn(navLink, "min-h-10 rounded-sm px-1 font-mono text-xs tracking-wider uppercase")}
								>
									<Download aria-hidden="true" className="size-[18px]" />
									{t.cv}
								</a>
							</li>
						</>
					)}
					<li aria-hidden="true" className="mx-3 h-5 w-px bg-border" />
					<li>
						<AnimatedThemeToggler aria-label={t.toggleTheme} title={t.toggleTheme} className={themeButton} />
					</li>
				</ul>

				<div className="flex items-center gap-1 justify-self-end md:hidden">
					<AnimatedThemeToggler aria-label={t.toggleTheme} title={t.toggleTheme} className={themeButton} />
					<MobileNavbar messages={{ navbar: dict.navbar, sections: dict.sections, socials: dict.socials }} />
				</div>
			</div>
		</header>
	);
}
