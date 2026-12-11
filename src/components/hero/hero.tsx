import { heroContent } from "@/config/hero";
import { siteConfig } from "@/config/site";

import { HeroHeading } from "./hero-heading";
import { ProfilePhoto } from "./profile-photo";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function Hero() {
  const content = heroContent;

  return (
    <section id="about" className="py-16 md:py-24 lg:py-28">
      {/* Same container and gutters as the navbar. */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-5 md:flex-row md:items-center md:gap-12 md:px-8 lg:gap-16">
        <ProfilePhoto
          src={siteConfig.photoPath}
          alt={content.photoAlt}
          initials={getInitials(siteConfig.name)}
        />

        <div className="w-full min-w-0 md:w-auto md:flex-1">
          <HeroHeading
            before={content.headingBefore}
            words={content.headingWords}
          />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80 md:text-xl">
            {content.description}
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground/80 md:text-xl">
            {content.focus}
          </p>
        </div>
      </div>
    </section>
  );
}
