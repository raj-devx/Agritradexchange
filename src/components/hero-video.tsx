"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const OVERLAP = 0.35; // seconds: the next copy starts this long before the current one ends

/**
 * Muted background video that fades in over the poster once it can play. It uses two identical
 * copies that hand over to each other just before the end, so the loop has no stall or flash
 * (the clip itself is pre-blended so its last frame flows into its first).
 * Skipped for reduced-motion and data-saver users; lighter file on small screens; pauses off-screen.
 */
export function HeroVideo({ className }: { className?: string }) {
  const a = useRef<HTMLVideoElement>(null);
  const b = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [front, setFront] = useState<0 | 1>(0);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) return;
    // Start the video only after the page (and its hero image) has finished loading, so the large
    // file never competes with the first paint.
    let t = 0;
    const start = () => {
      t = window.setTimeout(() => setSrc(window.innerWidth < 768 ? "/video-hero-m.mp4" : "/video-hero.mp4"), 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    const va = a.current;
    const vb = b.current;
    if (!src || !va || !vb) return;
    const vids = [va, vb];
    let cur = 0;
    let visible = true;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      vids[cur].play().catch(() => {});
      if (!visible) vids.forEach((v) => v.pause());
    });
    io.observe(va);
    const tick = () => {
      const v = vids[cur];
      if (visible && v.duration && v.currentTime >= v.duration - OVERLAP) {
        const nxt = 1 - cur;
        vids[nxt].currentTime = 0;
        vids[nxt].play().catch(() => {});
        cur = nxt;
        setFront(nxt as 0 | 1);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [src]);

  if (!src) return null;
  const common = {
    src,
    muted: true,
    playsInline: true,
    preload: "auto" as const,
    "aria-hidden": true,
    tabIndex: -1,
  };
  return (
    <>
      <video
        ref={a}
        {...common}
        autoPlay
        onCanPlay={() => setReady(true)}
        className={cn("absolute inset-0 size-full object-cover transition-opacity duration-[350ms]", ready && front === 0 ? "opacity-100" : "opacity-0", className)}
      />
      <video
        ref={b}
        {...common}
        className={cn("absolute inset-0 size-full object-cover transition-opacity duration-[350ms]", ready && front === 1 ? "opacity-100" : "opacity-0", className)}
      />
    </>
  );
}
