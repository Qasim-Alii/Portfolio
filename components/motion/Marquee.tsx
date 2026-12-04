"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "framer-motion";

import { cn } from "@/lib/utils";

/** CSS-only infinite marquee (transform animation), paused while off-screen. */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  className,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className
      )}
    >
      <div
        className={cn(
          "flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none",
          !inView && "[animation-play-state:paused]"
        )}
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center gap-14 pr-14">{children}</div>
        <div aria-hidden className="flex shrink-0 items-center gap-14 pr-14">
          {children}
        </div>
      </div>
    </div>
  );
}
