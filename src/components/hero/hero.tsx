import { heroContent } from "@/config/hero";
import siteConfig from "@/config/site";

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
    <section className="flex min-h-[calc(100svh)] items-center">
      {/* Same container and gutters as the navbar. */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-5 md:px-8 lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
        <ProfilePhoto
          photo={siteConfig.photo}
          alt={content.photoAlt}
          initials={getInitials(siteConfig.name)}
        />

        <div className="w-full min-w-0 lg:w-auto lg:flex-1">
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
