import { Fragment } from "react";

import { aboutContent } from "@/config/about";
import { TechLogos } from "@/components/about/tech-logos";

/**
 * Same container and gutters as the navbar and the hero. From `lg` the title
 * column has the width of the hero portrait and the same gap, so the
 * paragraphs line up with the hero text above them.
 */
export function About() {
  const content = aboutContent;

  return (
    <section id="about" className="pb-20 md:pb-28 lg:pb-32">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-6 border-t border-border pt-10 md:pt-12 lg:flex-row lg:gap-12 xl:gap-16">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground lg:w-[280px] lg:shrink-0 xl:w-[320px]">
            {content.title}
          </h2>
          <div>
            <div className="max-w-2xl min-w-0 space-y-5 text-lg leading-relaxed text-foreground/80 md:text-xl">
              {content.paragraphs.map((paragraph, index) => (
                <Fragment key={paragraph}>
                  <p>{paragraph}</p>
                  {index === content.techAfterParagraph && (
                    <TechLogos tech={content.tech} label={content.techLabel} />
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
