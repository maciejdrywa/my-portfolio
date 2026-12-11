import { LogoLoop, type LogoItem } from "@/components/ui/logo-loop";
import type { TechItem } from "@/config/about";

/**
 * Looping row of the technologies named in the text. Each logo is a mask over
 * `bg-foreground`, so it is monochrome and switches with the light/dark theme.
 * LogoLoop stops moving when the user prefers reduced motion.
 */
export function TechLogos({
  tech,
  label,
}: {
  tech: readonly TechItem[];
  label: string;
}) {
  const logos: LogoItem[] = tech.map(({ name, icon }) => ({
    title: name,
    ariaLabel: name,
    node: (
      <span
        role="img"
        aria-label={name}
        className="block size-[1em] bg-foreground"
        style={{
          WebkitMask: `url(${icon}) center / contain no-repeat`,
          mask: `url(${icon}) center / contain no-repeat`,
        }}
      />
    ),
  }));

  return (
    <div className="py-2 text-foreground">
      <LogoLoop
        logos={logos}
        ariaLabel={label}
        speed={40}
        logoHeight={32}
        gap={56}
        labels="below"
        pauseOnHover
        fadeOut
        intro={false}
      />
    </div>
  );
}
