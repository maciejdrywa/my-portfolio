import Link from "next/link";
import { Mail } from "lucide-react";
import siteData from "@/data/site";
import { sectionsLinks } from "@/data/navigation";
import {cn} from "@/lib/utils"
import { Download } from "lucide-react";
import MobileNavbar from "@/components/MobileNavbar";

const focusRing =
	"outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const navLink = `inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground ${focusRing}`;

export default function Navbar() {
  return (
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
        <div
            className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[1fr_auto] items-center px-5 md:grid-cols-[1fr_auto_1fr] md:px-8">
          <Link
              href="/"
              className={`justify-self-start rounded-sm font-semibold tracking-tight text-foreground ${focusRing}`}
          >
            {siteData.name}
          </Link>

          <nav aria-label="Main navigation" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {sectionsLinks.map((section) => (
                  <li key={section.id}>
                    <a href={section.href} className={`${navLink} min-h-10 rounded-sm`}>
                      {section.label}
                    </a>
                  </li>
              ))}
            </ul>
          </nav>

          <ul aria-label="Contact and profiles" className="hidden items-center gap-1 justify-self-end md:flex">
            {siteData.email && (
                <li>
                  <a
                      href={`mailto:${siteData.email}`}
                      aria-label="Email"
                      title="Email"
                      className={`${navLink} size-10 justify-center rounded-md`}
                  >
                    <Mail className="size-[18px]" aria-hidden="true"/>
                  </a>
                </li>
            )}
            {siteData.socials.map((social) =>
                social.href && (
                    <li key={social.id}>
                      <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          title={social.label}
                          className={`${navLink} size-10 justify-center rounded-md`}
                      >
                        {social.icon ? <social.icon className="size-[18px]"/> : social.label}
                      </a>
                    </li>
                )
            )}
            {siteData.cvPath && (
                <>
                  {siteData.socials.length > 0 && (
                    <li aria-hidden="true" className="mx-3 h-5 w-px bg-border" />
                  )}
                  <li>
                    <a
                      href={siteData.cvPath}
                      download
                      className={cn(
                        navLink,
                        "min-h-10 rounded-sm px-1 font-mono text-xs tracking-wider uppercase",
                      )}
                    >
                      <Download aria-hidden="true" className="size-[18px]" />
                      CV
                    </a>
                  </li>
                </>
            )}
          </ul>

          <div className="flex items-center gap-1 justify-self-end md:hidden">
            <MobileNavbar />
          </div>
        </div>
      </header>
  );
}
