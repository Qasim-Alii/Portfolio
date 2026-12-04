"use client";

import { useEffect } from "react";

export default function ChunkErrorHandler() {
  useEffect(() => {
    const reloadOnce = () => {
      const key = "chunk-load-reload";
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      window.location.reload();
    };

    const isChunkError = (value: unknown) => {
      const text = String(value ?? "");
      return (
        text.includes("ChunkLoadError") ||
        text.includes("Loading chunk") ||
        text.includes("Loading CSS chunk")
      );
    };

    const onError = (event: ErrorEvent) => {
      if (isChunkError(event.message) || isChunkError(event.error)) {
        reloadOnce();
      }
    };

    const onRejection = (event: PromiseRejectionEvent) => {
      if (isChunkError(event.reason)) {
        reloadOnce();
      }
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);

    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}
