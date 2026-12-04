"use client";

import { useEffect } from "react";

import { Container } from "@/components/site/Container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // After a deploy, an old tab can request chunks that no longer exist: reload once.
  useEffect(() => {
    const message = `${error?.name ?? ""} ${error?.message ?? ""}`;
    if (message.includes("ChunkLoadError") || message.includes("Loading chunk")) {
      const key = "chunk-load-reload";
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <Container className="flex min-h-[80svh] flex-col justify-center pt-24">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-signal">Error — something broke</p>
      <h1 className="mt-6 font-display text-[clamp(2.75rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
        The pipeline <span className="font-serif font-normal italic text-signal">stalled</span>.
      </h1>
      <p className="mt-6 max-w-md text-lg text-paper-dim">
        This page hit an unexpected error. Try again — it usually recovers.
      </p>
      <div className="mt-10">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-signal px-6 py-3 font-medium text-ink transition-transform duration-500 ease-expo hover:-translate-y-0.5"
        >
          Try again
        </button>
      </div>
    </Container>
  );
}
