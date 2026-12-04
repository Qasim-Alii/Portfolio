"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { TransitionLink } from "@/components/providers/TransitionProvider";

type Props = {
  children: string;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
  size?: "sm" | "md";
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
};

/**
 * Pill button: the label rolls vertically on hover while a fill sweeps up
 * from the bottom. Internal links go through the page-transition system.
 */
export function RollButton({
  children,
  href,
  onClick,
  variant = "solid",
  size = "md",
  icon,
  className,
  ariaLabel,
}: Props) {
  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium",
    "transition-[color,border-color,transform] duration-500 ease-expo active:scale-[0.97]",
    size === "md" ? "h-12 px-6 text-[15px]" : "h-9 px-4 text-[13px]",
    variant === "solid"
      ? "bg-signal text-ink"
      : "border border-paper/20 text-paper hover:border-signal hover:text-ink",
    className
  );

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-expo group-hover:scale-y-100",
          variant === "solid" ? "bg-paper" : "bg-signal"
        )}
      />
      <span className="relative block overflow-hidden leading-[1.25]">
        <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-expo group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
      {icon && (
        <span className="relative transition-transform duration-500 ease-expo group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    const internal = (href.startsWith("/") || href.startsWith("#")) && !href.endsWith(".pdf");
    if (internal) {
      return (
        <TransitionLink href={href} className={classes} aria-label={ariaLabel}>
          {inner}
        </TransitionLink>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}
