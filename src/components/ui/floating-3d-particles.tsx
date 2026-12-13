"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface Floating3DParticlesProps {
	className?: string;
	/** Number of particles on desktop; scaled down to 20% below 768 px */
	quantity?: number;
	/** Any CSS color. Defaults to the text color of the canvas, so it follows the theme via `text-*` classes */
	color?: string;
	/** Mean particle radius in px (each particle varies by ±40%) */
	size?: number;
	/** Mean particle opacity, 0–1 (each particle varies by ±0.2) */
	opacity?: number;
	/** Vertical speed in px per frame at 60 fps; positive drifts upward */
	drift?: number;
	/** 3D depth intensity, 0 (flat) – 1 (strong perspective) */
	depth?: number;
}

// Position in the unit cube, so the field does not have to be regenerated when the canvas is resized
interface Particle {
	x: number;
	y: number;
	z: number;
	radius: number;
	alpha: number;
}

const ROTATION_PER_FRAME = 0.0006;
const MOBILE_QUERY = "(max-width: 767px)";
const MOBILE_SHARE = 0.2;
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

// Canvas particle field with perspective projection, slow rotation around the vertical axis and an upward drift.
// Inspired by MagicUI "Floating 3D Particles", written for this project.
export function Floating3DParticles({
	className,
	quantity = 400,
	color,
	size = 5,
	opacity = 0.3,
	drift = 0.8,
	depth = 0.5,
}: Floating3DParticlesProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;

		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
		const mobile = window.matchMedia(MOBILE_QUERY);

		let particles: Particle[] = [];
		let fill = "";
		let width = 0;
		let height = 0;
		let dpr = 1;
		let angle = 0;
		let visible = true;
		let frameId = 0;
		let lastTime = 0;

		const resolveColor = () => {
			fill = color ?? getComputedStyle(canvas).color;
		};

		const createParticles = () => {
			const count = Math.round(mobile.matches ? quantity * MOBILE_SHARE : quantity);
			particles = Array.from({ length: count }, () => ({
				x: Math.random() * 2 - 1,
				y: Math.random() * 2 - 1,
				z: Math.random() * 2 - 1,
				radius: size * (0.6 + Math.random() * 0.8),
				alpha: clamp(opacity + (Math.random() * 0.4 - 0.2), 0, 1),
			}));
		};

		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = rect.width;
			height = rect.height;
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
		};

		const draw = () => {
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, width, height);
			ctx.fillStyle = fill;

			// The field is a cube around the center of the canvas, a bit taller than the canvas so drift can wrap unseen
			const halfSpan = Math.max(width, height) * 0.6;
			const halfHeight = height * 0.75;
			const focal = halfSpan * 2;
			const cos = Math.cos(angle);
			const sin = Math.sin(angle);

			for (const particle of particles) {
				const px = particle.x * halfSpan;
				const pz = particle.z * halfSpan;
				const rotatedX = px * cos - pz * sin;
				const rotatedZ = (px * sin + pz * cos) * depth;
				const scale = focal / (focal + rotatedZ);

				ctx.globalAlpha = clamp(particle.alpha * (0.5 + 0.5 * scale), 0, 1);
				ctx.beginPath();
				ctx.arc(
					width / 2 + rotatedX * scale,
					height / 2 + particle.y * halfHeight * scale,
					Math.max(particle.radius * scale, 0.3),
					0,
					Math.PI * 2,
				);
				ctx.fill();
			}
			ctx.globalAlpha = 1;
		};

		const step = (frames: number) => {
			angle += ROTATION_PER_FRAME * frames;
			// Drift is given in px, the particles live in the unit cube
			const distance = (drift * frames) / (height * 0.75 || 1);
			for (const particle of particles) {
				particle.y -= distance;
				if (particle.y < -1) particle.y += 2;
				else if (particle.y > 1) particle.y -= 2;
			}
		};

		const frame = (time: number) => {
			// Frames elapsed at 60 fps, capped so a background tab does not cause a jump
			step(Math.min((time - lastTime) / (1000 / 60), 3));
			lastTime = time;
			draw();
			frameId = requestAnimationFrame(frame);
		};

		// Animates only when it can be seen and the user did not ask for reduced motion; otherwise shows a still frame
		const update = () => {
			const shouldAnimate = visible && !document.hidden && !reducedMotion.matches;
			if (shouldAnimate && !frameId) {
				lastTime = performance.now();
				frameId = requestAnimationFrame(frame);
			} else if (!shouldAnimate) {
				cancelAnimationFrame(frameId);
				frameId = 0;
				draw();
			}
		};

		resolveColor();
		resize();
		createParticles();
		update();

		const resizeObserver = new ResizeObserver(() => {
			resize();
			draw();
		});
		resizeObserver.observe(canvas);

		const intersectionObserver = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			update();
		});
		intersectionObserver.observe(canvas);

		// A theme switch only changes the `dark` class on <html>
		const themeObserver = new MutationObserver(() => {
			resolveColor();
			if (!frameId) draw();
		});
		themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

		const onMobileChange = () => {
			createParticles();
			if (!frameId) draw();
		};

		document.addEventListener("visibilitychange", update);
		reducedMotion.addEventListener("change", update);
		mobile.addEventListener("change", onMobileChange);

		return () => {
			cancelAnimationFrame(frameId);
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			themeObserver.disconnect();
			document.removeEventListener("visibilitychange", update);
			reducedMotion.removeEventListener("change", update);
			mobile.removeEventListener("change", onMobileChange);
		};
	}, [quantity, color, size, opacity, drift, depth]);

	return <canvas ref={canvasRef} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full", className)} />;
}
