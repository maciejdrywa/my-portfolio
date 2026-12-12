import type { ComponentType } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export interface Social {
    id: number;
    label: string;
    href?: string;
    // Social icon component (e.g. from lucide-react or a custom SVG)
    icon?: ComponentType<{ className?: string }>;
}

export interface SiteData {
    // Portfolio user name
    name: string;
    // Contact email
    email?: string;
    // User social accounts links
    socials: Social[];
    // User cv file link
    cvPath?: string;
    // User image
    photo?: { src: string; width: number; height: number };
}



export const siteData: SiteData = {
    name: "Maciej Drywa",
    email: "mac.drywa@gmail.com",
    socials: [
        {id: 1, label: "GitHub", href: "https://github.com/maciejdrywa", icon: GithubIcon},
        {id: 2, label: "LinkedIn", href: "https://www.linkedin.com/in/maciej-drywa/", icon: LinkedinIcon},
        {id: 3, label: "YouTube", href: undefined},
    ],
    cvPath: "/cv/maciej-drywa.pdf",
    photo: { src: "/images/maciej-drywa.webp", width: 4082, height: 6123 },
}

export default siteData;