"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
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
    <div className="min-h-screen bg-[#000319] text-white flex flex-col items-center justify-center px-6 text-center">
      <h2 className="text-2xl font-semibold mb-3">Something went wrong</h2>
      <p className="text-white-200 mb-6 max-w-md">
        The page hit a client error. Reload to continue.
      </p>
      <button
        onClick={() => reset()}
        className="rounded-lg bg-white text-black px-5 py-2 font-medium"
      >
        Try again
      </button>
    </div>
  );
}
