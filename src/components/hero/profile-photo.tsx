import Image from "next/image";

interface ProfilePhotoProps {
  /** Transparent-background portrait; initials are shown when it is missing. */
  photo?: { src: string; width: number; height: number };
  alt: string;
  initials: string;
}

// 160–200 px on phones, 240 px on tablets, 280 px from lg and 320 px from xl.
// Centered while stacked above the text; in the desktop row the parent aligns it.
const widthClass =
  "w-[clamp(180px,60vw,260px)] self-center lg:self-auto md:w-60 lg:w-[280px] xl:w-[320px]";

export function ProfilePhoto({ photo, alt, initials }: ProfilePhotoProps) {
  if (!photo) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`hero-portrait ${widthClass} flex aspect-[3/4] shrink-0 items-center justify-center bg-muted font-mono text-5xl font-medium tracking-wider text-muted-foreground`}
      >
        <span aria-hidden="true">{initials}</span>
      </div>
    );
  }

  return (
    <div className={`${widthClass} shrink-0`}>
      <Image
        src={photo.src}
        alt={alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 1280px) 320px, (min-width: 1024px) 280px, (min-width: 768px) 240px, (max-width: 360px) 180px, (max-width: 460px) 50vw, 230px"
        priority
        className="hero-portrait block h-auto w-full"
      />
    </div>
  );
}
