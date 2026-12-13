"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Muted, looping background video that fades in over the poster image once it can play.
 * Skipped entirely for reduced-motion and data-saver users; a lighter file is used on small screens;
 * playback pauses while the hero is off-screen.
 */
export function HeroVideo({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) return;
    const go = () => setSrc(window.innerWidth < 768 ? "/video-hero-m.mp4" : "/video-hero.mp4");
    const t = window.setTimeout(go, 200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  if (!src) return null;
  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      tabIndex={-1}
      onCanPlay={() => setReady(true)}
      className={cn("absolute inset-0 size-full object-cover transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0", className)}
    />
  );
}
