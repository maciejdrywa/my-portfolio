"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Download, Mail, Menu, X } from "lucide-react";
import siteData from "@/data/site";
import { sectionsLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";

const focusRing =
	"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const iconButton = cn("inline-flex size-11 items-center justify-center rounded-md text-foreground", focusRing);

const menuLink = cn(
	"flex min-h-12 items-center gap-3 rounded-sm text-foreground transition-colors hover:text-muted-foreground",
	focusRing,
);

export default function MobileNavbar() {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	const socials = siteData.socials.filter((social) => social.href);
	const hasContact = Boolean(siteData.email) || socials.length > 0 || Boolean(siteData.cvPath);

	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger aria-label="Open menu" className={iconButton}>
				<Menu aria-hidden="true" className="size-5" />
			</Dialog.Trigger>

			<Dialog.Portal>
				<Dialog.Backdrop className="fixed inset-0 z-40 bg-background/80 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 md:hidden" />

				<Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,100vw)] flex-col border-l border-border bg-background px-5 py-3 transition-transform duration-200 data-ending-style:translate-x-full data-starting-style:translate-x-full md:hidden">
					<div className="flex h-10 items-center justify-between">
						<Dialog.Title className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
							Menu
						</Dialog.Title>
						<Dialog.Close aria-label="Close menu" className={iconButton}>
							<X aria-hidden="true" className="size-5" />
						</Dialog.Close>
					</div>

					<nav aria-label="Mobile navigation" className="mt-6">
						<ul>
							{sectionsLinks.map((section) => (
								<li key={section.id}>
									<a
										href={section.href}
										onClick={close}
										className={cn(menuLink, "text-2xl font-semibold tracking-tight")}
									>
										{section.label}
									</a>
								</li>
							))}
						</ul>
					</nav>

					{hasContact && (
						<ul aria-label="Contact and profiles" className="mt-8 border-t border-border pt-4">
							{siteData.email && (
								<li>
									<a href={`mailto:${siteData.email}`} className={cn(menuLink, "text-sm")}>
										<Mail aria-hidden="true" className="size-[18px]" />
										Email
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
										{social.label}
									</a>
								</li>
							))}
							{siteData.cvPath && (
								<li>
									<a
										href={siteData.cvPath}
										download
										className={cn(menuLink, "font-mono text-xs tracking-wider uppercase")}
									>
										<Download aria-hidden="true" className="size-[18px]" />
										CV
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
