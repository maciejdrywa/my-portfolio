"use client";

/**
 * BackspaceText, from https://motion-brew.com/components/backspace-text
 *
 * One self contained file: the component and the cn()
 * helper. Needs React 18 or 19 and Tailwind CSS v4.
 *
 * MIT License, Copyright (c) 2026 Md Eftakher. Free for personal and
 * commercial use: copy it, change it, ship it.
 */

import * as React from "react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

// Project adaptation: motion's useReducedMotion() can differ between the server
// render and the first client render, which caused a hydration mismatch with
// reduced motion on. This version reports `false` until hydration is done.
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useReducedMotion(): boolean {
  return React.useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

// BackspaceText

/**
 * BackspaceText
 *
 * Trigger: timeline. Types a word, holds, backspaces it letter by letter and
 * types the next, on a loop, with a blinking caret. New letters pop in with a
 * tiny rise. Screen readers get the full list once. Reduced motion shows the
 * first word, still.
 *
 * Engine: motion/react (letter pop-ins and a blinking caret; plain timers pace the typing).
 */

export interface BackspaceTextProps {
  /** Fixed text before the typed word. Default `"We design for"`. */
  before?: string;
  /** Words to type in turn. Default `["people.", "speed.", "delight."]`. */
  words?: string[];
  /** Milliseconds per typed letter. Default `75`. */
  typeSpeed?: number;
  /** Milliseconds per deleted letter. Default `40`. */
  deleteSpeed?: number;
  /** Milliseconds a finished word stays before deleting. Default `1400`. */
  pause?: number;
  /** Classes for the typed word. Default a violet tone. */
  wordClassName?: string;
  className?: string;
  /** Root element. Default `"p"`. Use `"h1"` to make it the page heading. */
  as?: "p" | "h1" | "h2" | "h3" | "div";
}

export const BackspaceText = React.forwardRef<HTMLElement, BackspaceTextProps>(function BackspaceText(
  {
    before = "We design for",
    words = ["people.", "speed.", "delight."],
    typeSpeed = 75,
    deleteSpeed = 40,
    pause = 1400,
    wordClassName = "text-violet-600 dark:text-violet-400",
    className,
    as: Tag = "p",
  },
  ref,
) {
  const still = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const [deleting, setDeleting] = React.useState(false);
  const word = words[index % words.length] ?? "";

  React.useEffect(() => {
    if (still) return;
    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && count === word.length) delay = pause;
    if (deleting && count === 0) delay = 300;
    const id = window.setTimeout(() => {
      if (!deleting && count < word.length) setCount(count + 1);
      else if (!deleting) setDeleting(true);
      else if (count > 0) setCount(count - 1);
      else {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [count, deleting, word, words.length, typeSpeed, deleteSpeed, pause, still]);

  const shown = still ? word : word.slice(0, count);

  // Project adaptation: every letter is its own inline-block, so on a narrow
  // screen a line could break in the middle of a word. Letters are grouped
  // into no-wrap words (breaks only at spaces) and the caret travels with the
  // last word, so it can never be left alone on the next line.
  const tokens = shown
    .split(/( )/)
    .filter(Boolean)
    .reduce<Array<{ text: string; start: number }>>((acc, text) => {
      const prev = acc[acc.length - 1];
      const start = prev ? prev.start + Array.from(prev.text).length : 0;
      return [...acc, { text, start }];
    }, []);
  const lastToken = tokens[tokens.length - 1];
  const caretInLastWord = lastToken !== undefined && lastToken.text !== " ";

  const caret = (
    <motion.span
      className="ml-[0.06em] inline-block h-[0.95em] w-[0.08em] translate-y-[0.12em] rounded-full bg-current align-baseline"
      animate={still ? undefined : { opacity: [1, 1, 0, 0] }}
      transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
    />
  );

  return (
    <Tag ref={ref as React.Ref<never>} className={cn(className)}>
      <span className="sr-only">
        {before} {words.join(" ")}
      </span>
      <span aria-hidden>
        {before}{" "}
        <span className={cn("whitespace-pre-wrap", wordClassName)}>
          {tokens.map((token) =>
            token.text === " " ? (
              " "
            ) : (
              <span key={`${index}-w${token.start}`} className="inline-block whitespace-nowrap">
                {Array.from(token.text).map((ch, i) => (
                  <motion.span
                    key={`${index}-${token.start + i}`}
                    className="inline-block"
                    initial={{ opacity: 0, y: "0.15em" }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.12 }}
                  >
                    {ch}
                  </motion.span>
                ))}
                {token === lastToken && caret}
              </span>
            ),
          )}
        </span>
        {!caretInLastWord && caret}
      </span>
    </Tag>
  );
});
