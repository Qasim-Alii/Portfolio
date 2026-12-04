"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";

import { EASE_IN_OUT } from "@/lib/motion";
import { scrollToTarget, useLenis } from "./SmoothScroll";

type ImageSource = {
  src: string;
  fit?: "cover" | "contain";
  getEl: () => HTMLElement | null;
};
type NavigateOptions = { label?: string; image?: ImageSource };
type Rect = { top: number; left: number; width: number; height: number };
type ImageState = {
  src: string;
  fit: "cover" | "contain";
  from: Rect;
  to: Rect;
  phase: "expand" | "hold" | "fade";
};

const TransitionContext = createContext<{
  navigate: (href: string, options?: NavigateOptions) => void;
}>({ navigate: () => {} });

export const usePageTransition = () => useContext(TransitionContext);

/** Height of the case-study cover. Must match `CaseStudy` header (min(78vh, 820px)). */
const coverHeight = () => Math.min(window.innerHeight * 0.78, 820);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const reduce = useReducedMotion();

  const [curtain, setCurtain] = useState<"idle" | "cover" | "reveal">("idle");
  const [label, setLabel] = useState("");
  const [image, setImage] = useState<ImageState | null>(null);
  const pending = useRef<{ href: string; path: string; hash: string } | null>(null);
  const safety = useRef<number>();

  const scrollToHash = useCallback(
    (hash: string, immediate: boolean) => {
      const el = hash ? document.getElementById(hash) : null;
      scrollToTarget(lenis, el ?? 0, { immediate });
    },
    [lenis]
  );

  const reset = useCallback(() => {
    pending.current = null;
    setCurtain("idle");
    setImage(null);
    lenis?.start();
  }, [lenis]);

  const navigate = useCallback(
    (href: string, options: NavigateOptions = {}) => {
      const url = new URL(href, window.location.href);
      const hash = decodeURIComponent(url.hash.slice(1));

      // Same page: just scroll.
      if (url.pathname === window.location.pathname) {
        scrollToHash(hash, false);
        if (hash) window.history.replaceState(null, "", `#${hash}`);
        return;
      }
      if (pending.current) return;

      const target = url.pathname + url.search + url.hash;
      pending.current = { href: target, path: url.pathname, hash };
      window.clearTimeout(safety.current);
      safety.current = window.setTimeout(reset, 6000);

      if (reduce) {
        router.push(target, { scroll: false });
        return;
      }

      lenis?.stop();
      const el = options.image?.getEl();
      if (options.image && el) {
        const r = el.getBoundingClientRect();
        router.prefetch(url.pathname);
        setImage({
          src: options.image.src,
          fit: options.image.fit ?? "cover",
          from: { top: r.top, left: r.left, width: r.width, height: r.height },
          to: { top: 0, left: 0, width: window.innerWidth, height: coverHeight() },
          phase: "expand",
        });
        return;
      }

      setLabel(options.label ?? url.pathname);
      setCurtain("cover");
    },
    [lenis, reduce, reset, router, scrollToHash]
  );

  // Route changed: jump to the right scroll position under the cover, then reveal.
  useEffect(() => {
    const p = pending.current;
    if (!p || p.path !== pathname) return;
    pending.current = null;
    window.clearTimeout(safety.current);

    // Lenis caches the page height, so re-measure before jumping; then jump
    // again a frame later in case late layout (fonts, sticky sections) moved the target.
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      lenis?.start();
      lenis?.resize();
      scrollToHash(p.hash, true);
      inner = requestAnimationFrame(() => {
        lenis?.resize();
        scrollToHash(p.hash, true);
        setCurtain((c) => (c === "cover" ? "reveal" : c));
        setImage((img) => (img ? { ...img, phase: "fade" } : img));
      });
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [pathname, lenis, scrollToHash]);

  useEffect(() => () => window.clearTimeout(safety.current), []);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}

      {/* Curtain wipe */}
      <motion.div
        aria-hidden
        className={`fixed inset-0 z-[95] flex items-center justify-center bg-ink-3 ${
          curtain === "idle" ? "pointer-events-none" : "pointer-events-auto"
        }`}
        style={{ originY: curtain === "reveal" ? 0 : 1 }}
        initial={false}
        animate={{ scaleY: curtain === "cover" ? 1 : 0 }}
        transition={
          curtain === "idle" ? { duration: 0 } : { duration: 0.75, ease: EASE_IN_OUT }
        }
        onAnimationComplete={() => {
          if (curtain === "cover" && pending.current) {
            router.push(pending.current.href, { scroll: false });
          } else if (curtain === "reveal") {
            setCurtain("idle");
          }
        }}
      >
        <motion.span
          className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper-mute"
          animate={{ opacity: curtain === "cover" ? 1 : 0 }}
          transition={{ duration: 0.3, delay: curtain === "cover" ? 0.3 : 0 }}
        >
          <span className="text-signal">→</span> {label}
        </motion.span>
      </motion.div>

      {/* Shared-image transition into a case study */}
      <AnimatePresence>
        {image && (
          <motion.div
            key="image-transition"
            aria-hidden
            className="fixed inset-0 z-[95]"
            initial={{ opacity: 1 }}
            animate={{ opacity: image.phase === "fade" ? 0 : 1 }}
            transition={{
              duration: 0.5,
              delay: image.phase === "fade" ? 0.15 : 0,
              ease: "easeOut",
            }}
            onAnimationComplete={() => {
              if (image.phase === "fade") setImage(null);
            }}
          >
            <motion.div
              className="absolute inset-0 bg-ink"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />
            <motion.div
              className="absolute overflow-hidden bg-ink-2"
              initial={{ ...image.from, borderRadius: 16 }}
              animate={{ ...image.to, borderRadius: 0 }}
              transition={{ duration: 0.95, ease: EASE_IN_OUT }}
              onAnimationComplete={() => {
                if (image.phase === "expand" && pending.current) {
                  setImage((i) => (i ? { ...i, phase: "hold" } : i));
                  router.push(pending.current.href, { scroll: false });
                }
              }}
            >
              <Image
                src={image.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className={
                  image.fit === "contain" ? "object-contain" : "object-cover object-top"
                }
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  label?: string;
  image?: ImageSource;
};

/** An <a> that routes through the page-transition system (modifier-clicks still open new tabs). */
export const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(
  function TransitionLink({ href, label, image, onClick, onMouseEnter, children, ...rest }, ref) {
    const { navigate } = usePageTransition();
    const router = useRouter();
    return (
      <a
        ref={ref}
        href={href}
        onMouseEnter={(e) => {
          onMouseEnter?.(e);
          if (href.startsWith("/")) router.prefetch(href.split("#")[0] || "/");
        }}
        onClick={(e) => {
          onClick?.(e);
          if (
            e.defaultPrevented ||
            e.button !== 0 ||
            e.metaKey ||
            e.ctrlKey ||
            e.shiftKey ||
            e.altKey
          )
            return;
          e.preventDefault();
          navigate(href, { label, image });
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }
);
