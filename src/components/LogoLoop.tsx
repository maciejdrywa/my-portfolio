"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface LogoLoopItem {
	// Visible label and accessible name
	name: string;
	// Path to an SVG used as a mask, so the logo takes the current text color in both themes
	logo: string;
}

interface LogoLoopProps {
	items: LogoLoopItem[];
	// Scroll speed in px per second
	speed?: number;
	// Space between items in px
	gap?: number;
	// Logo height in px
	logoHeight?: number;
	pauseOnHover?: boolean;
	// Fade the items out at both edges
	fadeOut?: boolean;
	// Width of each faded edge as a fraction of the container (0 to 0.5)
	fadeOutWidth?: number;
	draggable?: boolean;
	ariaLabel: string;
	className?: string;
}

interface DragState {
	pointerId: number;
	startX: number;
	startY: number;
	active: boolean;
	// Pointer distance at the moment the drag started, so the track does not jump
	anchor: number;
	startOffset: number;
	// Recent [time, distance] samples used to compute the release velocity
	samples: [number, number][];
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const wrap = (value: number, period: number) => ((value % period) + period) % period;
const smootherstep = (t: number) => t * t * t * (t * (6 * t - 15) + 10);

// Builds a mask gradient with 13 smooth stops per edge (instead of a hard linear fade)
function fadeMask(width: number): string | undefined {
	const edge = 100 * clamp(width, 0, 0.5);
	if (edge <= 0) return undefined;

	const stops: string[] = [];
	for (let i = 0; i <= 12; i++) {
		stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${((edge * i) / 12).toFixed(3)}%`);
	}
	for (let i = 12; i >= 0; i--) {
		stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(100 - (edge * i) / 12).toFixed(3)}%`);
	}
	return `linear-gradient(to right, ${stops.join(", ")})`;
}

export default function LogoLoop({
	items,
	speed = 120,
	gap = 32,
	logoHeight = 28,
	pauseOnHover = false,
	fadeOut = true,
	fadeOutWidth = 0.12,
	draggable = true,
	ariaLabel,
	className,
}: LogoLoopProps) {
	const rootRef = useRef<HTMLDivElement>(null);
	const trackRef = useRef<HTMLDivElement>(null);
	// How many copies of the list are needed to fill the container without gaps
	const [copies, setCopies] = useState(3);

	// Latest props for the animation loop, which is set up only once
	const optionsRef = useRef({ speed, pauseOnHover, draggable });
	useEffect(() => {
		optionsRef.current = { speed, pauseOnHover, draggable };
	}, [speed, pauseOnHover, draggable]);

	useEffect(() => {
		const root = rootRef.current;
		const track = trackRef.current;
		if (!root || !track) return;

		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

		const state = {
			offset: 0,
			velocity: 0,
			// Width of one copy of the list, including the trailing gap
			period: 0,
			// After a fast drag, ease back to normal speed more slowly
			glide: false,
			hovered: false,
			visible: true,
			reduced: reducedMotion.matches,
			drag: null as DragState | null,
			suppressClickUntil: 0,
			raf: 0,
			lastTime: 0,
		};

		const measure = () => {
			const lists = track.children;
			if (!lists.length) return;

			const first = lists[0].getBoundingClientRect();
			const second = lists[1]?.getBoundingClientRect();
			state.period = second ? second.left - first.left : first.width;

			if (state.period > 0) {
				const needed = Math.max(2, Math.ceil(root.clientWidth / state.period) + 1);
				setCopies((current) => (current === needed ? current : needed));
				state.offset = wrap(state.offset, state.period);
			}
		};

		const render = () => {
			track.style.transform = `translate3d(${(-state.offset).toFixed(2)}px, 0px, 0px)`;
		};

		const tick = (now: number) => {
			state.raf = 0;
			if (state.period <= 0) return;

			const dt = state.lastTime ? clamp((now - state.lastTime) / 1000, 0, 0.1) : 0;
			state.lastTime = now;

			const options = optionsRef.current;
			const paused = state.reduced || (state.hovered && options.pauseOnHover);
			const target = paused ? 0 : options.speed;
			let keepRunning = false;

			if (state.drag?.active) {
				keepRunning = true;
			} else {
				// Ease the velocity towards the target, so pausing and resuming feel smooth
				const smoothing = state.glide ? 0.8 : 0.25;
				state.velocity += (target - state.velocity) * (1 - Math.exp(-dt / smoothing));
				if (state.glide && Math.abs(state.velocity - target) < 2) state.glide = false;
				if (Math.abs(state.velocity - target) < 0.01) state.velocity = target;

				state.offset = wrap(state.offset + state.velocity * dt, state.period);
				keepRunning = state.velocity !== 0 || target !== 0;
			}

			render();

			if (keepRunning && state.visible && !document.hidden) {
				state.raf = requestAnimationFrame(tick);
			}
		};

		const wake = () => {
			if (state.raf || !state.visible) return;
			state.lastTime = 0;
			state.raf = requestAnimationFrame(tick);
		};

		const onPointerEnter = () => {
			state.hovered = true;
			wake();
		};

		const onPointerLeave = () => {
			state.hovered = false;
			wake();
		};

		const onPointerDown = (event: PointerEvent) => {
			if (!optionsRef.current.draggable) return;
			if (event.pointerType === "mouse" && event.button !== 0) return;

			state.drag = {
				pointerId: event.pointerId,
				startX: event.clientX,
				startY: event.clientY,
				active: false,
				anchor: 0,
				startOffset: 0,
				samples: [],
			};
		};

		const onPointerMove = (event: PointerEvent) => {
			const drag = state.drag;
			if (!drag || event.pointerId !== drag.pointerId) return;

			const dx = event.clientX - drag.startX;
			const dy = event.clientY - drag.startY;

			if (!drag.active) {
				// Wait for a clear horizontal movement; a vertical one is a page scroll
				if (Math.abs(dx) < 6) return;
				if (Math.abs(dy) > Math.abs(dx)) {
					state.drag = null;
					return;
				}

				drag.active = true;
				drag.anchor = dx;
				drag.startOffset = state.offset;
				state.velocity = 0;
				state.glide = false;
				try {
					root.setPointerCapture(event.pointerId);
				} catch {}
				root.setAttribute("data-dragging", "");
			}

			state.offset = wrap(drag.startOffset - (dx - drag.anchor), state.period || 1);

			const now = performance.now();
			drag.samples.push([now, dx]);
			while (drag.samples.length > 2 && now - drag.samples[0][0] > 100) drag.samples.shift();

			render();
			wake();
		};

		const endDrag = (event: PointerEvent, cancelled: boolean) => {
			const drag = state.drag;
			if (!drag || event.pointerId !== drag.pointerId) return;
			state.drag = null;
			if (!drag.active) return;

			root.removeAttribute("data-dragging");
			try {
				root.releasePointerCapture(event.pointerId);
			} catch {}

			const now = performance.now();
			// A drag ends with a click event; ignore it so nothing is triggered by accident
			state.suppressClickUntil = now + 400;

			// Throw the track with the speed of the last movement
			let releaseVelocity = 0;
			const samples = drag.samples;
			if (!cancelled && samples.length > 1) {
				const [firstTime, firstDx] = samples[0];
				const [lastTime, lastDx] = samples[samples.length - 1];
				if (lastTime > firstTime && now - lastTime < 80) {
					releaseVelocity = clamp((-(lastDx - firstDx) / (lastTime - firstTime)) * 1000, -4000, 4000);
				}
			}

			state.velocity = releaseVelocity;
			state.glide = Math.abs(releaseVelocity) > 30;
			wake();
		};

		const onPointerUp = (event: PointerEvent) => endDrag(event, false);
		const onPointerCancel = (event: PointerEvent) => endDrag(event, true);

		const onClickCapture = (event: MouseEvent) => {
			if (performance.now() < state.suppressClickUntil) {
				event.preventDefault();
				event.stopPropagation();
				state.suppressClickUntil = 0;
			}
		};

		const onDragStart = (event: DragEvent) => {
			if (optionsRef.current.draggable) event.preventDefault();
		};

		const onReducedMotionChange = () => {
			state.reduced = reducedMotion.matches;
			wake();
		};

		const onVisibilityChange = () => {
			if (!document.hidden) wake();
		};

		root.addEventListener("pointerenter", onPointerEnter);
		root.addEventListener("pointerleave", onPointerLeave);
		root.addEventListener("pointerdown", onPointerDown);
		root.addEventListener("pointermove", onPointerMove);
		root.addEventListener("pointerup", onPointerUp);
		root.addEventListener("pointercancel", onPointerCancel);
		root.addEventListener("lostpointercapture", onPointerCancel);
		root.addEventListener("click", onClickCapture, true);
		root.addEventListener("dragstart", onDragStart);
		reducedMotion.addEventListener("change", onReducedMotionChange);
		document.addEventListener("visibilitychange", onVisibilityChange);

		// Re-measure when the container or the list changes size (resize, fonts loading)
		const resizeObserver = new ResizeObserver(() => {
			measure();
			render();
			wake();
		});
		resizeObserver.observe(root);
		if (track.firstElementChild) resizeObserver.observe(track.firstElementChild);

		// Stop the animation while the loop is off screen
		const intersectionObserver = new IntersectionObserver(
			(entries) => {
				state.visible = entries[entries.length - 1].isIntersecting;
				wake();
			},
			{ threshold: 0.1 },
		);
		intersectionObserver.observe(root);

		measure();
		wake();

		return () => {
			cancelAnimationFrame(state.raf);
			root.removeEventListener("pointerenter", onPointerEnter);
			root.removeEventListener("pointerleave", onPointerLeave);
			root.removeEventListener("pointerdown", onPointerDown);
			root.removeEventListener("pointermove", onPointerMove);
			root.removeEventListener("pointerup", onPointerUp);
			root.removeEventListener("pointercancel", onPointerCancel);
			root.removeEventListener("lostpointercapture", onPointerCancel);
			root.removeEventListener("click", onClickCapture, true);
			root.removeEventListener("dragstart", onDragStart);
			reducedMotion.removeEventListener("change", onReducedMotionChange);
			document.removeEventListener("visibilitychange", onVisibilityChange);
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
		};
	}, []);

	const mask = fadeOut ? fadeMask(fadeOutWidth) : undefined;
	const rootStyle: CSSProperties = mask ? { WebkitMaskImage: mask, maskImage: mask } : {};

	return (
		<div
			ref={rootRef}
			role="region"
			aria-label={ariaLabel}
			style={rootStyle}
			className={cn(
				"relative w-full overflow-clip [-webkit-tap-highlight-color:transparent]",
				draggable &&
					"cursor-grab touch-pan-y touch-pinch-zoom data-dragging:cursor-grabbing data-dragging:**:cursor-grabbing",
				className,
			)}
		>
			<div ref={trackRef} className="relative z-0 flex w-max select-none will-change-transform">
				{Array.from({ length: copies }, (_, copy) => (
					// Only the first copy is announced by screen readers; the rest are visual duplicates
					<ul key={copy} aria-hidden={copy > 0 || undefined} className="m-0 flex list-none items-center p-0">
						{items.map((item) => (
							<li
								key={item.name}
								className="relative flex-none leading-none"
								style={{ marginRight: gap, fontSize: logoHeight }}
							>
								<div className="inline-flex flex-col items-center" style={{ gap: logoHeight * 0.22 }}>
									<span
										aria-hidden="true"
										className="block size-[1em] bg-current"
										style={{
											WebkitMask: `url(${item.logo}) center / contain no-repeat`,
											mask: `url(${item.logo}) center / contain no-repeat`,
										}}
									/>
									<span
										className="leading-[1.2] font-medium whitespace-nowrap opacity-72"
										style={{ fontSize: `max(11px, ${logoHeight * 0.26}px)` }}
									>
										{item.name}
									</span>
								</div>
							</li>
						))}
					</ul>
				))}
			</div>
		</div>
	);
}
