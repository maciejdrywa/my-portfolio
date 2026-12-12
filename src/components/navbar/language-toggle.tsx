"use client";

import { Languages } from "lucide-react";

import { useLanguage, type Language } from "@/components/language/language-provider";
import { cn } from "@/lib/utils";

const nextLanguage: Record<Language, Language> = { en: "pl", pl: "en" };

export function LanguageToggle({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => setLanguage(nextLanguage[language])}
      aria-label={`${label}: ${language.toUpperCase()}`}
      title={label}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-1.5 rounded-md px-2 font-mono text-xs tracking-wider text-muted-foreground uppercase transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <Languages aria-hidden="true" className="size-[18px]" />
      {language}
    </button>
  );
}
