export interface HeroContent {
  /** Fixed text before the typed phrase (the h1 starts with it). */
  headingBefore: string;
  /** Phrases typed one after another, in a loop. */
  headingWords: readonly string[];
  description: string;
  focus: string;
  photoAlt: string;
}

export const heroContent: HeroContent = {
  headingBefore: "I'm",
  headingWords: [
    "Maciek",
    "a software engineer",
    "a full-stack developer",
    "a mobile app developer",
  ],
  description:
    "I'm a third-year Computer Science student at Gdańsk University of Technology, based in Gdańsk, Poland.",
  focus:
    "I build web and mobile applications and explore how AI and machine learning can turn ideas into useful products.",
  photoAlt: "Portrait of Maciej Drywa",
};
