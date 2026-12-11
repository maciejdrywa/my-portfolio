/**
 * Central site data. Optional values are intentionally left unset until real
 * data is provided; the UI renders nothing for a missing value.
 */
export interface SiteConfig {
  name: string;
  /** Contact email address, rendered as a `mailto:` link. */
  email?: string;
  /** Absolute URLs of public profiles. */
  socials: {
    github?: string;
    linkedin?: string;
    youtube?: string;
  };
  /** Path of the CV file inside `public/`, e.g. "/cv/maciej-drywa.pdf". */
  cvPath?: string;
  /** Path of the profile photo inside `public/`, e.g. "/images/maciej-drywa.jpg". */
  photoPath?: string;
}

export const siteConfig: SiteConfig = {
  name: "Maciej Drywa",
  email: "maciej.drywa.dev@gmail.com",
  socials: {
    github: "https://github.com/maciejdrywa",
    linkedin: "https://www.linkedin.com/in/maciej-drywa",
    youtube: undefined,
  },
  cvPath: "/cv/maciej-drywa.pdf",
  photoPath: undefined,
};
