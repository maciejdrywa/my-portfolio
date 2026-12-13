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
    email: "mac.drywa@gmail.com",
    location: "Gdańsk, Poland",
    socials: [
        {id: "github", href: "https://github.com/maciejdrywa", icon: GithubIcon},
        {id: "linkedin", href: "https://www.linkedin.com/in/maciej-drywa/", icon: LinkedinIcon},
        {id: "youtube", href: undefined},
    ],
    cvPath: "/cv/maciej-drywa.pdf",
    photo: { src: "/images/maciej-drywa.webp", width: 4082, height: 6123 },
}

export default siteData;