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
  /**
   * Transparent-background portrait inside `public/`. `width` and `height` are
   * the file's real pixel size, so next/image keeps its natural proportions.
   */
  photo?: { src: string; width: number; height: number };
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
  photo: { src: "/images/maciej-drywa.webp", width: 4082, height: 6123 },
};

export default siteConfig;
