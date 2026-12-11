import { BackspaceText } from "@/components/ui/backspace-text";

interface HeroHeadingProps {
  before: string;
  words: readonly string[];
}

/**
 * The page's only h1, rendered by Motion Brew's BackspaceText.
 *
 * BackspaceText has no built-in size reservation, so every full line is
 * stacked invisibly in one grid cell (cell = tallest line, e.g. two lines on
 * a phone) and the animated heading is absolutely positioned on top. Typing
 * and deleting therefore never move the content below.
 */
export function HeroHeading({ before, words }: HeroHeadingProps) {
  return (
    <div className="relative text-[clamp(2.5rem,1.4rem+4.5vw,3.75rem)] leading-[1.05] font-semibold tracking-tight text-foreground">
      <span aria-hidden="true" className="grid">
        {words.map((word) => (
          <span key={word} className="invisible col-start-1 row-start-1">
            {before} {word}
          </span>
        ))}
      </span>

      <BackspaceText
        as="h1"
        before={before}
        words={[...words]}
        typeSpeed={80}
        deleteSpeed={40}
        pause={2200}
        wordClassName="text-foreground"
        className="absolute inset-0"
      />
    </div>
  );
}
