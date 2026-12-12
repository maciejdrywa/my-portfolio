import { Download } from "lucide-react";
import Link from "next/link";

import { navbarMessages, sectionLinks } from "@/config/navigation";
import siteConfig from "@/config/site";
import { cn } from "@/lib/utils";

import { ContactIcon } from "./contact-icon";
import { getContactLinks } from "./contact-links";
import { LanguageToggle } from "./language-toggle";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export const navLinkClass =
  "inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const iconLinkClass = cn(
  navLinkClass,
  "size-10 justify-center rounded-md",
);

export function Navbar() {
  const messages = navbarMessages;
  const contactLinks = getContactLinks(siteConfig, messages);
  const cvPath = siteConfig.cvPath;
  const sections = sectionLinks.map((link) => ({
    id: link.id,
    href: link.href,
    label: link.label,
  }));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_auto_1fr] md:px-8">
        <Link
          href="/"
          aria-label={messages.homeLabel}
          className="justify-self-start rounded-sm font-semibold tracking-tight text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {siteConfig.name}
        </Link>

        <nav aria-label={messages.navLabel} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={section.href}
                  className={cn(navLinkClass, "min-h-10 rounded-sm")}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul
          aria-label={messages.contactLabel}
          className="hidden items-center gap-1 justify-self-end md:flex"
        >
          {contactLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                aria-label={link.label}
                title={link.label}
                className={iconLinkClass}
                {...(link.external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                <ContactIcon id={link.id} className="size-[18px]" />
              </a>
            </li>
          ))}
          {cvPath && (
            <>
              {contactLinks.length > 0 && (
                <li aria-hidden="true" className="mx-3 h-5 w-px bg-border" />
              )}
              <li>
                <a
                  href={cvPath}
                  download
                  className={cn(
                    navLinkClass,
                    "min-h-10 rounded-sm px-1 font-mono text-xs tracking-wider uppercase",
                  )}
                >
                  {messages.cv}
                  <Download aria-hidden="true" className="size-[18px]" />
                </a>
              </li>
            </>
          )}
          <li className={contactLinks.length > 0 || cvPath ? "ml-2" : undefined}>
            <LanguageToggle label={messages.toggleLanguage} />
          </li>
          <li>
            <ThemeToggle label={messages.toggleTheme} />
          </li>
        </ul>

        <div className="flex items-center gap-1 justify-self-end md:hidden">
          <LanguageToggle label={messages.toggleLanguage} />
          <ThemeToggle label={messages.toggleTheme} />
          <MobileNav
            sections={sections}
            contactLinks={contactLinks}
            cvPath={cvPath}
            messages={messages}
          />
        </div>
      </div>
    </header>
  );
}
