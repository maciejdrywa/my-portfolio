export interface TechItem {
  name: string;
  /** SVG in `public/logos/`, drawn in the text color so it follows the theme. */
  icon: string;
}

export interface AboutContent {
  title: string;
  /** Short paragraphs, rendered in order. */
  paragraphs: readonly string[];
  /** The technology logos are shown after the paragraph with this index. */
  techAfterParagraph: number;
  /** Technologies named in the text. React Native uses the React atom. */
  tech: readonly TechItem[];
  techLabel: string;
}

/**
 * NOTE: the free-time paragraph and some personal details below are
 * placeholders and should be replaced with real information.
 */
export const aboutContent: AboutContent = {
  title: "About me",
  techAfterParagraph: 1,
  techLabel: "Technologies I work with",
  tech: [
    { name: "HTML5", icon: "/logos/html.svg" },
    { name: "CSS", icon: "/logos/css.svg" },
    { name: "TypeScript", icon: "/logos/typescript.svg" },
    { name: "React", icon: "/logos/react.svg" },
    { name: "Next.js", icon: "/logos/nextdotjs.svg" },
    { name: "React Native", icon: "/logos/react.svg" },
    { name: "Python", icon: "/logos/python.svg" },
    { name: "Django", icon: "/logos/django.svg" },
    { name: "Fast Api", icon: "/logos/fastapi.svg" },
    { name: "Express", icon: "/logos/express.svg" },
    { name: "Sprig Boot", icon: "/logos/springboot.svg" },
    { name: "Postman", icon: "/logos/postman.svg" },
    { name: "Postgres", icon: "/logos/postgres.svg" },
    { name: "Supabase", icon: "/logos/supabase.svg" },
    { name: "Docker", icon: "/logos/docker.svg" },
  ],
  paragraphs: [
    "I'm Maciej Drywa. Alongside my studies, I've learned most of what I know about software by building it: my own side projects, team projects and hackathons. What I enjoy most is taking a rough idea and carrying it end to end, from the data model and API to the screen someone actually uses.",
    "I work across the stack. On the frontend I mostly use TypeScript, React and Next.js, with React Native when the same idea needs to live on a phone. On the backend I write TypeScript, Python code and now I'm learning Spring",
    "Next, I want to grow as a software engineer who combines full-stack development with AI features implementation . I'd like to build products of my own, and software that is genuinely useful to the people using it.",
  ],
};
