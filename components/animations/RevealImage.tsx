"use client";

import React, { useRef } from "react";
import { gsap, prefersReducedMotion, registerGSAP, useGSAP } from "@/lib/gsap";

interface RevealImageProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealImage({
  children,
  className = "",
  delay = 0,
}: RevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGSAP();

      gsap.fromTo(
        containerRef.current,
        { clipPath: "inset(6% 0% 0% 0%)", opacity: 0.92 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.0,
          delay,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
