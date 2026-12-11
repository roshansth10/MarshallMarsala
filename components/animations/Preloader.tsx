"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, registerGSAP, useGSAP } from "@/lib/gsap";
import { useAtelier } from "@/lib/context/AtelierContext";

export function Preloader() {
  const { preloaderDone, markPreloaderDone } = useAtelier();
  const containerRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (preloaderDone) {
      setHidden(true);
    }
  }, [preloaderDone]);

  // Safety guard so the preloader can never block the page indefinitely
  useEffect(() => {
    if (hidden) return;
    const timer = window.setTimeout(() => {
      markPreloaderDone();
      setHidden(true);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [hidden, markPreloaderDone]);

  useGSAP(
    () => {
      if (hidden || preloaderDone) return;

      if (prefersReducedMotion()) {
        markPreloaderDone();
        setHidden(true);
        return;
      }

      registerGSAP();

      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true);
        },
      });

      tl.fromTo(
        logoWrapRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: "power2.inOut" },
          "-=0.15"
        )
        .to(
          [logoWrapRef.current, lineRef.current],
          {
            opacity: 0,
            y: -6,
            duration: 0.28,
            ease: "power2.in",
          },
          "+=0.08"
        )
        .to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.36,
            ease: "power2.inOut",
            onStart: () => {
              markPreloaderDone();
            },
          },
          "-=0.06"
        );
    },
    { scope: containerRef, dependencies: [hidden, preloaderDone] }
  );

  if (hidden || preloaderDone) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#3D1020] px-6 select-none"
    >
      <div ref={logoWrapRef} className="flex flex-col items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/brand/marshall-logo.png"
          alt="Marshall Marsala"
          width={752}
          height={432}
          fetchPriority="high"
          className="h-auto w-52 sm:w-60 object-contain"
        />
      </div>
      <div className="mt-7 h-px w-28 overflow-hidden bg-[#C6A56B]/20">
        <div
          ref={lineRef}
          className="h-full w-full origin-left scale-x-0 bg-[#C6A56B]"
        />
      </div>
    </div>
  );
}
