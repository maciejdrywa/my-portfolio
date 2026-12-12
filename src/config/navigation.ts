export interface SectionLink {
  id: string;
  /** In-page anchor of the target section. */
  href: `#${string}`;
  label: string;
}

export const sectionLinks: readonly SectionLink[] = [
  { id: "about", href: "#about", label: "About me" },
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
  toggleLanguage: string;
}

export const navbarMessages: NavbarMessages = {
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
  toggleLanguage: "Switch language",
};
