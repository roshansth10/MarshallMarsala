"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/lib/data/collections";
import { INSTAGRAM_PROFILE_URL } from "@/lib/data/social";
import { gsap, prefersReducedMotion, registerGSAP, useGSAP } from "@/lib/gsap";

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      registerGSAP();

      gsap.fromTo(
        footerRef.current,
        { opacity: 0.85, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="bg-[#3D1020] text-[#F8F4ED] border-t border-[#C6A56B]/25"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-16 md:pt-24 pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand Identity */}
          <div className="md:col-span-5 lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/assets/brand/marshall-logo.png"
                alt="Marshall Marsala"
                width={752}
                height={432}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#E9DFD2]/80 font-light">
              A luxury bridal couture house dedicated to heirloom embroidery,
              architectural silhouettes, and bespoke craftsmanship crafted for
              timeless celebrations.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 lg:col-span-2 lg:col-start-6">
            <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C6A56B]">
              The House
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#E9DFD2]/85">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#E4D2A8] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/catalog"
                  className="hover:text-[#E4D2A8] transition-colors"
                >
                  Catalogue
                </Link>
              </li>
              <li>
                <Link
                  href="/story"
                  className="hover:text-[#E4D2A8] transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#E4D2A8] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections Column */}
          <div className="md:col-span-2 lg:col-span-2">
            <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C6A56B]">
              Collections
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#E9DFD2]/85">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    href={`/catalog?category=${col.slug}`}
                    className="hover:text-[#E4D2A8] transition-colors"
                  >
                    {col.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Atelier & Appointments */}
          <div className="md:col-span-3 lg:col-span-3">
            <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#C6A56B]">
              Private Atelier
            </h3>
            <div className="mt-5 space-y-3 text-sm text-[#E9DFD2]/85 font-light">
              <p>Kathmandu, Nepal</p>
              <p className="text-[#E9DFD2]/70">
                By Private Bridal Appointment
              </p>
              <p className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 border-b border-[#C6A56B]/50 pb-0.5 text-xs uppercase tracking-[0.18em] text-[#E4D2A8] hover:border-[#E4D2A8] transition-colors"
                >
                  Schedule a Consultation
                </Link>
              </p>
              <p className="pt-2">
                <a
                  href={INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#E9DFD2]/90 hover:text-[#E4D2A8] transition-colors"
                >
                  Instagram @marshallmarsala
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.35} />
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Hairline Copyright Row */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[#C6A56B]/20 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-[#E9DFD2]/60 tracking-[0.06em]">
          <p>&copy; {new Date().getFullYear()} Marshall Marsala. All rights reserved.</p>
          <p className="text-[#E9DFD2]/50">
            Bespoke Bridal Couture · Made to Order
          </p>
        </div>
      </div>
    </footer>
  );
}
