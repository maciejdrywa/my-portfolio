"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Download, Mail, Menu, X } from "lucide-react";
import siteData from "@/data/site";
import { sectionsLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n/get-dictionary";

const focusRing =
	"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const iconButton = cn("inline-flex size-11 items-center justify-center rounded-md text-foreground", focusRing);

const menuLink = cn(
	"flex min-h-12 items-center gap-3 rounded-sm text-foreground transition-colors hover:text-muted-foreground",
	focusRing,
);

// Only plain strings, so they can be passed from the server Navbar to this Client Component
interface MobileNavbarProps {
	messages: Pick<Dictionary, "navbar" | "sections" | "socials">;
}

export default function MobileNavbar({ messages }: MobileNavbarProps) {
	const t = messages.navbar;
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	const socials = siteData.socials.filter((social) => social.href);
	const hasContact = Boolean(siteData.email) || socials.length > 0 || Boolean(siteData.cvPath);

	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger aria-label={t.openMenu} className={iconButton}>
				<Menu aria-hidden="true" className="size-5" />
			</Dialog.Trigger>

			<Dialog.Portal>
				<Dialog.Backdrop className="fixed inset-0 z-40 bg-background/80 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 md:hidden" />

				<Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,100vw)] flex-col border-l border-border bg-background px-5 py-3 transition-transform duration-200 data-ending-style:translate-x-full data-starting-style:translate-x-full md:hidden">
					<div className="flex h-10 items-center justify-between">
						<Dialog.Title className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
							{t.menuTitle}
						</Dialog.Title>
						<Dialog.Close aria-label={t.closeMenu} className={iconButton}>
							<X aria-hidden="true" className="size-5" />
						</Dialog.Close>
					</div>

					<nav aria-label={t.mobileNavigation} className="mt-6">
						<ul>
							{sectionsLinks.map((section) => (
								<li key={section.id}>
									<a
										href={section.href}
										onClick={close}
										className={cn(menuLink, "text-2xl font-semibold tracking-tight")}
									>
										{messages.sections[section.id]}
									</a>
								</li>
							))}
						</ul>
					</nav>

					{hasContact && (
						<ul aria-label={t.contactAndProfiles} className="mt-8 border-t border-border pt-4">
							{siteData.email && (
								<li>
									<a
											href={`mailto:${siteData.email}`}
											data-analytics-event="email_click"
											data-analytics-location="mobile_menu"
											className={cn(menuLink, "text-sm")}
										>
										<Mail aria-hidden="true" className="size-[18px]" />
										{t.email}
									</a>
								</li>
							)}
							{socials.map((social) => (
								<li key={social.id}>
									<a
										href={social.href}
										target="_blank"
										rel="noopener noreferrer"
										className={cn(menuLink, "text-sm")}
									>
										{social.icon && <social.icon className="size-[18px]" />}
										{messages.socials[social.id]}
									</a>
								</li>
							))}
							{siteData.cvPath && (
								<li>
									<a
										href={siteData.cvPath}
										download
										data-analytics-event="cv_download"
										data-analytics-location="mobile_menu"
										className={cn(menuLink, "font-mono text-xs tracking-wider uppercase")}
									>
										<Download aria-hidden="true" className="size-[18px]" />
										{t.cv}
									</a>
								</li>
							)}
						</ul>
					)}
				</Dialog.Popup>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
