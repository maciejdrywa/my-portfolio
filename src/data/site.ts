import type { ComponentType } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import type { Dictionary } from "@/i18n/get-dictionary";

export interface Social {
    // Key of the label in the dictionary's `socials` group
    id: keyof Dictionary["socials"];
    href?: string;
    // Social icon component (e.g. from lucide-react or a custom SVG)
    icon?: ComponentType<{ className?: string }>;
}

export interface SiteData {
    // Portfolio user name
    name: string;
    // Canonical production origin, without a trailing slash
    url: string;
    // Short professional headline shared by the page title, the OG image and the structured data
    headline: string;
    // Date (YYYY-MM-DD) of the last meaningful content change. Bump it when the page content changes;
    // a build-time `new Date()` would change on every deploy
    lastModified: string;
    // Privacy policy page; analytics stays disabled until it is set
    privacyPolicyUrl?: string;
    // Contact email
    email?: string;
    // Place shown in the contact section
    location?: string;
    // User social accounts links
    socials: Social[];
    // User cv file link
    cvPath?: string;
    // User image
    photo?: { src: string; width: number; height: number };
}



export const siteData: SiteData = {
    name: "Maciej Drywa",
    url: "https://maciejdrywa.com",
    headline: "Software Engineer & Full-Stack Developer",
    lastModified: "2026-12-13",
    privacyPolicyUrl: "https://github.com/maciejdrywa/my-portfolio/blob/main/PRIVACY_POLICY.md",
    email: "mac.drywa@gmail.com",
    location: "Gdańsk, Poland",
    socials: [
        {id: "github", href: "https://github.com/maciejdrywa", icon: GithubIcon},
        {id: "linkedin", href: "https://www.linkedin.com/in/maciej-drywa/", icon: LinkedinIcon},
        {id: "youtube", href: undefined},
    ],
    cvPath: "/cv/maciej-drywa.pdf",
    photo: { src: "/images/maciej-drywa.webp", width: 1000, height: 1500 },
}

export default siteData;