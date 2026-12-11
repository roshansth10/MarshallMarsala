"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion, registerGSAP, useGSAP } from "@/lib/gsap";

export function CampaignSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGSAP();

      gsap.fromTo(
        imgWrapRef.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Marshall Marsala Bridal Visual Campaign"
      className="relative flex min-h-[72svh] md:min-h-[82svh] w-full items-center overflow-hidden bg-[#240B14]"
    >
      {/* Restrained Parallax Image Layer */}
      <div
        ref={imgWrapRef}
        className="absolute inset-x-0 -top-[10%] -bottom-[10%] will-change-transform"
      >
        <Image
          src="/assets/images/editorial/campaign-wide.jpg"
          alt="Marshall Marsala campaign portrait featuring an embroidered crimson lehenga and translucent bridal veil"
          fill
          sizes="100vw"
          className="object-cover object-[70%_22%] md:object-center"
        />
      </div>

      {/* Left Editorial Gradient Veil preserving the bride clearly on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#240B14]/88 via-[#3D1020]/50 to-transparent"
      />

      {/* Editorial Statement */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20">
        <div className="max-w-xl text-[#F8F4ED]">
          <h2 className="font-editorial text-[clamp(2.3rem,4.4vw,3.95rem)] font-light leading-[1.08] tracking-[-0.01em] text-[#F8F4ED]">
            An Heirloom of Grace,{" "}
            <em className="italic font-normal text-[#E4D2A8]">
              Tailored to Your Story.
            </em>
          </h2>
          <p className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-[#E9DFD2]/85 font-light">
            Experience unhurried, one-on-one bridal styling in our private
            atelier or via personal virtual consultation.
          </p>

          <div className="mt-9">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 border border-[#E4D2A8]/80 bg-[#3D1020]/35 px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F8F4ED] transition-colors duration-300 hover:border-[#F8F4ED] hover:bg-[#F8F4ED] hover:text-[#3D1020]"
            >
              <span>Book a Private Consultation</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.35}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
