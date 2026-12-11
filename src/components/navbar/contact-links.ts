import type { NavbarMessages } from "@/config/navigation";
import type { SiteConfig } from "@/config/site";

export type ContactLinkId = "email" | "github" | "linkedin" | "youtube";

export interface ContactLink {
  id: ContactLinkId;
  label: string;
  href: string;
  external: boolean;
}

/** Builds only the links that have real data in the site config. */
export function getContactLinks(
  site: SiteConfig,
  messages: NavbarMessages,
): ContactLink[] {
  const links: Array<ContactLink | null> = [
    site.email
      ? {
          id: "email",
          label: messages.email,
          href: `mailto:${site.email}`,
          external: false,
        }
      : null,
    site.socials.github
      ? {
          id: "github",
          label: messages.github,
          href: site.socials.github,
          external: true,
        }
      : null,
    site.socials.linkedin
      ? {
          id: "linkedin",
          label: messages.linkedin,
          href: site.socials.linkedin,
          external: true,
        }
      : null,
    site.socials.youtube
      ? {
          id: "youtube",
          label: messages.youtube,
          href: site.socials.youtube,
          external: true,
        }
      : null,
  ];
  return links.filter((link): link is ContactLink => link !== null);
}
