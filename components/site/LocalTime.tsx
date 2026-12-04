"use client";

import { useEffect, useState } from "react";

import { site } from "@/data/site";

/** Live local time in Karachi. Rendered client-side only to avoid hydration mismatch. */
export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: site.timezone,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className}>
      <time className="tabular-nums">{time ?? "--:--"}</time> {site.timezoneLabel}
    </span>
  );
}
