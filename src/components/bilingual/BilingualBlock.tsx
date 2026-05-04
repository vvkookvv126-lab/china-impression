import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

const RU_PLACEHOLDER = "Русский текст готовится";

interface BilingualBlockProps {
  zh: ReactNode;
  ru?: ReactNode;
  layout?: "stacked" | "inline";
  as?: ElementType;
  className?: string;
  zhClassName?: string;
  ruClassName?: string;
  hideDivider?: boolean;
}

function isStringEmpty(value: ReactNode): boolean {
  return typeof value === "string" ? value.trim().length === 0 : value == null;
}

export function BilingualBlock({
  zh,
  ru,
  layout = "stacked",
  as,
  className,
  zhClassName,
  ruClassName,
  hideDivider = false,
}: BilingualBlockProps) {
  const Tag = (as ?? "div") as ElementType;
  const ruIsPlaceholder = isStringEmpty(ru);
  const ruDisplay: ReactNode = ruIsPlaceholder ? RU_PLACEHOLDER : ru;

  if (layout === "inline") {
    return (
      <Tag
        className={cn(
          "flex flex-wrap items-baseline gap-x-2 gap-y-1",
          className,
        )}
      >
        <span className={cn("font-serif-zh", zhClassName)}>{zh}</span>
        <span className="text-ink/40">·</span>
        <span
          lang="ru"
          className={cn(
            "font-serif-ru italic text-ink/80",
            ruIsPlaceholder && "opacity-50",
            ruClassName,
          )}
        >
          {ruDisplay}
        </span>
      </Tag>
    );
  }

  return (
    <Tag className={cn("space-y-1.5", className)}>
      <span
        className={cn("block font-serif-zh leading-relaxed", zhClassName)}
      >
        {zh}
      </span>
      {!hideDivider && <span aria-hidden className="block seal-divider" />}
      <span
        lang="ru"
        className={cn(
          "block font-serif-ru italic leading-relaxed text-ink/80",
          ruIsPlaceholder && "opacity-50",
          ruClassName,
        )}
      >
        {ruDisplay}
      </span>
    </Tag>
  );
}

export const RU_FALLBACK = RU_PLACEHOLDER;
