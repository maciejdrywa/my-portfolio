import type { Locale } from "./locales";

export interface SectionLink {
  id: string;
  /** In-page anchor of the target section. */
  href: `#${string}`;
  label: Record<Locale, string>;
}

export const sectionLinks: readonly SectionLink[] = [
  { id: "about", href: "#about", label: { en: "About me", pl: "O mnie" } },
];

export interface NavbarMessages {
  homeLabel: string;
  navLabel: string;
  contactLabel: string;
  cv: string;
  openMenu: string;
  closeMenu: string;
  menuTitle: string;
  email: string;
  github: string;
  linkedin: string;
  youtube: string;
  toggleTheme: string;
}

export const navbarMessages: Record<Locale, NavbarMessages> = {
  en: {
    homeLabel: "Maciej Drywa, go to top of page",
    navLabel: "Main navigation",
    contactLabel: "Contact and profiles",
    cv: "CV",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
    email: "Email",
    github: "GitHub",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    toggleTheme: "Toggle light/dark theme",
  },
  pl: {
    homeLabel: "Maciej Drywa, przejdź na początek strony",
    navLabel: "Nawigacja główna",
    contactLabel: "Kontakt i profile",
    cv: "CV",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    menuTitle: "Menu",
    email: "Email",
    github: "GitHub",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    toggleTheme: "Przełącz motyw jasny/ciemny",
  },
};
