import Image from "next/image";

interface ProfilePhotoProps {
  /** Path inside `public/`. When missing, initials are shown instead. */
  src?: string;
  alt: string;
  initials: string;
}

const frameClass =
  "relative size-36 shrink-0 overflow-hidden rounded-full border border-border md:size-40";

export function ProfilePhoto({ src, alt, initials }: ProfilePhotoProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${frameClass} flex items-center justify-center bg-muted font-mono text-4xl font-medium tracking-wider text-muted-foreground`}
      >
        <span aria-hidden="true">{initials}</span>
      </div>
    );
  }

  return (
    <div className={frameClass}>
      <Image
        src={src}
        alt={alt}
        width={320}
        height={320}
        sizes="(min-width: 768px) 160px, 144px"
        priority
        className="size-full object-cover"
      />
    </div>
  );
}
