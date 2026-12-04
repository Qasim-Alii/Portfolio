"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import animationData from "@/data/confetti.json";
import { site } from "@/data/site";
import { RollButton } from "./RollButton";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

/** Copy-email with the original confetti celebration, preserved from the old bento card. */
export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setFailed(false);
      setCopied(true);
      setPlayKey((k) => k + 1);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      console.error("Failed to copy email:", error);
      setFailed(true);
    }
  };

  return (
    <div className="relative inline-block">
      {copied && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <Lottie
            key={playKey}
            animationData={animationData}
            loop={false}
            autoplay
            className="h-[220px] w-[420px]"
          />
        </div>
      )}
      <RollButton
        onClick={handleCopy}
        icon={copied ? <Check size={16} /> : <Copy size={16} />}
      >
        {copied ? "Email copied!" : failed ? "Copy failed — use the link" : "Copy my email"}
      </RollButton>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
}
