"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageCredit } from "@/types/province";
import { cn } from "@/lib/cn";

interface Props {
  image: ImageCredit;
  sizes?: string;
  priority?: boolean;
  aspect?: string;
  className?: string;
  rounded?: string;
}

export function ImageWithCredit({
  image,
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
  aspect = "aspect-[4/3]",
  className,
  rounded = "rounded-lg",
}: Props) {
  const [revealed, setRevealed] = useState(false);

  const altText = `${image.altZh}${image.altRu ? " / " + image.altRu : ""}`;
  const needsVerification = image.status === "needs-verification";

  return (
    <figure
      className={cn(
        "group relative overflow-hidden bg-ink/5",
        aspect,
        rounded,
        className,
      )}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onFocus={() => setRevealed(true)}
      onBlur={() => setRevealed(false)}
    >
      <Image
        src={image.url}
        alt={altText}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition duration-500 group-hover:scale-[1.02]"
      />
      <button
        type="button"
        aria-label="Show image credit / Показать источник"
        onClick={(e) => {
          e.preventDefault();
          setRevealed((v) => !v);
        }}
        className="absolute right-2 top-2 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink/70 text-paper opacity-0 transition group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-china-red"
      >
        <span aria-hidden className="font-serif-zh text-sm leading-none">
          ⓘ
        </span>
      </button>
      {needsVerification && (
        <span className="absolute left-2 top-2 z-10 rounded-full bg-china-red/90 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-paper">
          来源待核实 · Источник требует проверки
        </span>
      )}
      <figcaption
        className={cn(
          "absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/85 via-ink/65 to-transparent px-3 pb-2 pt-6 text-[11px] leading-snug text-paper transition-opacity duration-300",
          revealed ? "opacity-100" : "opacity-0",
        )}
      >
        <a
          href={image.imageSourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-serif-zh underline decoration-china-red decoration-2 underline-offset-2 hover:decoration-paper"
        >
          {image.imageSourceName}
        </a>
        <span className="mx-1 opacity-60">·</span>
        <span className="opacity-90">{image.author}</span>
        <span className="mx-1 opacity-60">·</span>
        <span className="opacity-90">{image.license}</span>
      </figcaption>
    </figure>
  );
}
