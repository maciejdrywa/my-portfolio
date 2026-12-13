"use client";

import { useEffect, useState, useSyncExternalStore, type ElementType } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Tracks the system "reduce motion" setting; on the server we assume animations are enabled
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
	const media = window.matchMedia(REDUCED_MOTION_QUERY);
	media.addEventListener("change", onChange);
	return () => media.removeEventListener("change", onChange);
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getServerReducedMotion = () => false;

interface Segment {
	text: string;
	// Position of the segment's first character in the whole word, used for stable keys
	start: number;
}

// Splits text into words and spaces so words never break in the middle
function toSegments(text: string): Segment[] {
	return text
		.split(/( )/)
		.filter(Boolean)
		.reduce<Segment[]>((segments, part) => {
			const previous = segments.at(-1);
			const start = previous ? previous.start + Array.from(previous.text).length : 0;
			return [...segments, { text: part, start }];
		}, []);
}

interface BackspaceTextProps {
	// Static text before the animated part, e.g. "I'm"
	before?: string;
	words: string[];
	// Time in ms to type one character
	typeSpeed?: number;
	// Time in ms to delete one character
	deleteSpeed?: number;
	// Time in ms the full word stays on screen
	pause?: number;
	wordClassName?: string;
	className?: string;
	as?: ElementType;
}

export default function BackspaceText({
	before = "",
	words,
	typeSpeed = 75,
	deleteSpeed = 40,
	pause = 1400,
	wordClassName,
	className,
	as: Component = "p",
}: BackspaceTextProps) {
	const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, getReducedMotion, getServerReducedMotion);

	const [wordIndex, setWordIndex] = useState(0);
	const [charCount, setCharCount] = useState(0);
	const [isDeleting, setIsDeleting] = useState(false);

	const word = words[wordIndex % words.length] ?? "";

	useEffect(() => {
		if (reducedMotion) return;

		let delay = isDeleting ? deleteSpeed : typeSpeed;
		if (!isDeleting && charCount === word.length) delay = pause;
		if (isDeleting && charCount === 0) delay = 300;

		const timeout = window.setTimeout(() => {
			if (!isDeleting && charCount < word.length) {
				setCharCount(charCount + 1);
			} else if (!isDeleting) {
				setIsDeleting(true);
			} else if (charCount > 0) {
				setCharCount(charCount - 1);
			} else {
				setIsDeleting(false);
				setWordIndex((index) => (index + 1) % words.length);
			}
		}, delay);

		return () => window.clearTimeout(timeout);
	}, [charCount, isDeleting, word, words.length, typeSpeed, deleteSpeed, pause, reducedMotion]);

	// With reduced motion, show the whole first word without animation
	const visibleText = reducedMotion ? word : word.slice(0, charCount);
	const segments = toSegments(visibleText);
	const lastSegment = segments.at(-1);
	// Keeping the cursor inside the last word stops it wrapping to a new line on its own
	const cursorInsideWord = lastSegment !== undefined && lastSegment.text !== " ";

	const cursor = (
		<motion.span
			className="ml-[0.06em] inline-block h-[0.95em] w-[0.08em] translate-y-[0.12em] rounded-full bg-current align-baseline"
			animate={reducedMotion ? undefined : { opacity: [1, 1, 0, 0] }}
			transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
		/>
	);

	return (
		<Component className={className}>
			<span className="sr-only">
				{before} {words.join(", ")}
			</span>
			<span aria-hidden="true">
				{before}{" "}
				<span className={cn("whitespace-pre-wrap", wordClassName)}>
					{segments.map((segment) =>
						segment.text === " " ? (
							" "
						) : (
							<span key={`${wordIndex}-w${segment.start}`} className="inline-block whitespace-nowrap">
								{Array.from(segment.text).map((char, i) => (
									<motion.span
										key={`${wordIndex}-${segment.start + i}`}
										className="inline-block"
										initial={{ opacity: 0, y: "0.15em" }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.12 }}
									>
										{char}
									</motion.span>
								))}
								{segment === lastSegment && cursor}
							</span>
						),
					)}
				</span>
				{!cursorInsideWord && cursor}
			</span>
		</Component>
	);
}
