"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, type UseInViewOptions, type Variants } from "motion/react";

type BlurFadeDirection = "up" | "down" | "left" | "right";

export interface BlurFadeProps {
	children: ReactNode;
	className?: string;
	/** Seconds to wait before the animation starts */
	delay?: number;
	duration?: number;
	/** Distance in px the element travels while appearing */
	offset?: number;
	direction?: BlurFadeDirection;
	blur?: string;
	/** Wait for the element to enter the viewport instead of animating on mount */
	inView?: boolean;
	inViewMargin?: UseInViewOptions["margin"];
}

// Adapted from MagicUI BlurFade: plays once and falls back to a plain fade for reduced motion
export function BlurFade({
	children,
	className,
	delay = 0,
	duration = 0.4,
	offset = 6,
	direction = "down",
	blur = "6px",
	inView = false,
	inViewMargin = "-50px",
}: BlurFadeProps) {
	const ref = useRef<HTMLDivElement>(null);
	const isInView = useInView(ref, { once: true, margin: inViewMargin });
	const reduceMotion = useReducedMotion();

	const axis = direction === "left" || direction === "right" ? "x" : "y";
	const distance = direction === "right" || direction === "down" ? -offset : offset;

	// The hidden state must not depend on the reduced-motion preference: it is rendered on the server,
	// where the preference is unknown, and a different client value would break hydration
	const variants: Variants = {
		hidden: { [axis]: distance, opacity: 0, filter: `blur(${blur})` },
		visible: { [axis]: 0, opacity: 1, filter: "blur(0px)" },
	};

	return (
		<motion.div
			ref={ref}
			initial="hidden"
			animate={!inView || isInView ? "visible" : "hidden"}
			variants={variants}
			// Reduced motion: only the opacity fades, the offset and blur jump to their end state at once
			transition={
				reduceMotion
					? { opacity: { delay, duration, ease: "easeOut" }, default: { delay, duration: 0 } }
					: { delay, duration, ease: "easeOut" }
			}
			className={className}
		>
			{children}
		</motion.div>
	);
}
