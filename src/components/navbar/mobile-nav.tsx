"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Download, Menu, X } from "lucide-react";
import { useState } from "react";

import type { NavbarMessages } from "@/config/navigation";
import { cn } from "@/lib/utils";

import { ContactIcon } from "./contact-icon";
import type { ContactLink } from "./contact-links";

interface MobileNavProps {
  sections: ReadonlyArray<{ id: string; href: string; label: string }>;
  contactLinks: readonly ContactLink[];
  cvPath?: string;
  messages: NavbarMessages;
}

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const rowClass = cn(
  "flex min-h-12 items-center gap-3 rounded-sm text-foreground transition-colors hover:text-muted-foreground",
  focusRing,
);

export function MobileNav({
  sections,
  contactLinks,
  cvPath,
  messages,
}: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label={messages.openMenu}
        className={cn(
          "inline-flex size-11 items-center justify-center justify-self-end rounded-md text-foreground md:hidden",
          focusRing,
        )}
      >
        <Menu aria-hidden="true" className="size-5" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-background/80 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 md:hidden" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,100vw)] flex-col border-l border-border bg-background px-5 py-3 transition-transform duration-200 data-ending-style:translate-x-full data-starting-style:translate-x-full md:hidden">
          <div className="flex h-10 items-center justify-between">
            <Dialog.Title className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
              {messages.menuTitle}
            </Dialog.Title>
            <Dialog.Close
              aria-label={messages.closeMenu}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-md text-foreground",
                focusRing,
              )}
            >
              <X aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>

          <nav aria-label={messages.navLabel} className="mt-6">
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={section.href}
                    onClick={close}
                    className={cn(rowClass, "text-2xl font-semibold tracking-tight")}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {(contactLinks.length > 0 || cvPath) && (
            <ul
              aria-label={messages.contactLabel}
              className="mt-8 border-t border-border pt-4"
            >
              {contactLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={cn(rowClass, "text-sm")}
                    {...(link.external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    <ContactIcon id={link.id} className="size-[18px]" />
                    {link.label}
                  </a>
                </li>
              ))}
              {cvPath && (
                <li>
                  <a
                    href={cvPath}
                    download
                    className={cn(
                      rowClass,
                      "font-mono text-xs tracking-wider uppercase",
                    )}
                  >
                    <Download aria-hidden="true" className="size-[18px]" />
                    {messages.cv}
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
