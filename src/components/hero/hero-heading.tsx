import { BackspaceText } from "@/components/ui/backspace-text";

interface HeroHeadingProps {
  before: string;
  words: readonly string[];
}

/**
 * Width of the longest heading ("I'm a mobile app developer" plus the caret)
 * measured in em at the heading's weight and tracking. The font size below is
 * the container width divided by this, so the longest phrase always fits on
 * one line. Re-measure it if the words change.
 */
const LONGEST_LINE_EM = 12.6;

/**
 * The page's only h1, rendered by Motion Brew's BackspaceText.
 *
 * - The outer element is a size container; the font size is derived from its
 *   width (`cqw`), capped at 3.75rem, and is set only here.
 * - Every full line is stacked invisibly in one grid cell, so the cell is as
 *   wide and as tall as the longest line and the layout never changes while
 *   typing. The animated heading sits on top of it, on one line (nowrap).
 */
export function HeroHeading({ before, words }: HeroHeadingProps) {
  return (
    <div className="@container w-full">
      <div
        style={{ fontSize: `min(3.75rem, calc(100cqw / ${LONGEST_LINE_EM}))` }}
        className="relative leading-[1.15] font-semibold tracking-tight whitespace-nowrap text-foreground"
      >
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
    </div>
  );
}
