"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ArrowUpRight } from "lucide-react";
import { useAtelier } from "@/lib/context/AtelierContext";
import { COLLECTIONS } from "@/lib/data/collections";
import { INSTAGRAM_PROFILE_URL } from "@/lib/data/social";

export function MobileNavDrawer() {
  const { activeDrawer, closeDrawer } = useAtelier();

  if (activeDrawer !== "mobile-nav") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 flex flex-col bg-[#3D1020] text-[#F8F4ED] md:hidden"
    >
      <div className="flex h-20 items-center justify-between border-b border-[#C6A56B]/20 px-6">
        <Link href="/" onClick={closeDrawer}>
          <Image
            src="/assets/brand/marshall-logo.png"
            alt="Marshall Marsala"
            width={752}
            height={432}
            className="h-11 w-auto object-contain"
          />
        </Link>
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Close navigation menu"
          className="p-2 text-[#F8F4ED] hover:text-[#E4D2A8]"
        >
          <X className="h-6 w-6" strokeWidth={1.35} />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-between overflow-y-auto px-7 py-10">
        <div className="space-y-6">
          <Link
            href="/"
            onClick={closeDrawer}
            className="block font-editorial text-4xl font-light text-[#F8F4ED] hover:text-[#E4D2A8]"
          >
            Home
          </Link>
          <Link
            href="/catalog"
            onClick={closeDrawer}
            className="block font-editorial text-4xl font-light text-[#F8F4ED] hover:text-[#E4D2A8]"
          >
            Catalog
          </Link>
          <Link
            href="/story"
            onClick={closeDrawer}
            className="block font-editorial text-4xl font-light text-[#F8F4ED] hover:text-[#E4D2A8]"
          >
            Our Story
          </Link>
          <Link
            href="/contact"
            onClick={closeDrawer}
            className="block font-editorial text-4xl font-light text-[#F8F4ED] hover:text-[#E4D2A8]"
          >
            Contact
          </Link>

          <div className="pt-6 border-t border-[#C6A56B]/20">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A56B]">
              Collections
            </p>
            <div className="mt-4 space-y-3">
              {COLLECTIONS.map((col) => (
                <Link
                  key={col.slug}
                  href={`/catalog?category=${col.slug}`}
                  onClick={closeDrawer}
                  className="block text-sm tracking-[0.06em] text-[#E9DFD2]/85 hover:text-[#E4D2A8]"
                >
                  {col.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#C6A56B]/20 pt-6">
          <p className="text-xs text-[#E9DFD2]/75">
            Kathmandu, Nepal · By Private Appointment
          </p>
          <a
            href={INSTAGRAM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#E4D2A8]"
          >
            Instagram @marshallmarsala
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.35} />
          </a>
        </div>
      </nav>
    </div>
  );
}
