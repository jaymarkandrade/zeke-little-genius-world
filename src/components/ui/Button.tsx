"use client";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { sfx } from "@/services/audio/audio-manager";

type Tone = "sun" | "coral" | "sky" | "mint" | "grape" | "bubble" | "white" | "leaf";
type Size = "sm" | "md" | "lg" | "xl";

const TONES: Record<Tone, string> = {
  sun: "bg-sun text-ink",
  coral: "bg-coral-deep text-white",
  sky: "bg-sky-deep text-white",
  mint: "bg-mint-deep text-white",
  grape: "bg-grape-deep text-white",
  bubble: "bg-bubble-deep text-white",
  leaf: "bg-leaf text-ink",
  white: "bg-white text-ink",
};

const SIZES: Record<Size, string> = {
  sm: "min-h-12 px-4 text-base gap-2 rounded-2xl",
  md: "min-h-14 px-5 text-lg gap-2 rounded-3xl",
  lg: "min-h-16 px-7 text-2xl gap-3 rounded-3xl",
  xl: "min-h-20 px-10 text-3xl sm:text-4xl gap-3 rounded-[2rem]",
};

export interface BigButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: Tone;
  size?: Size;
  icon?: ReactNode;
  silent?: boolean;
}

/** Chunky, squishy button used everywhere. Minimum 48px touch target. */
export const BigButton = forwardRef<HTMLButtonElement, BigButtonProps>(function BigButton(
  { tone = "sun", size = "md", icon, children, className = "", onClick, silent, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      {...rest}
      onClick={(e) => {
        if (!silent) sfx("tap");
        onClick?.(e);
      }}
      className={`inline-flex items-center justify-center font-bold shadow-pop-sm transition-[transform,box-shadow] duration-150 active:translate-y-1 active:shadow-press disabled:opacity-50 ${TONES[tone]} ${SIZES[size]} ${className}`}
    >
      {icon}
      {children}
    </button>
  );
});

/** Round icon-only button (sound toggle, back, replay…). Always labelled. */
export function IconButton({
  label,
  children,
  tone = "white",
  className = "",
  onClick,
  pressed,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; tone?: Tone; pressed?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      {...rest}
      onClick={(e) => {
        sfx("tap");
        onClick?.(e);
      }}
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full shadow-pop-sm transition-transform active:translate-y-0.5 active:shadow-press sm:h-14 sm:w-14 ${TONES[tone]} ${className}`}
    >
      {children}
    </button>
  );
}
