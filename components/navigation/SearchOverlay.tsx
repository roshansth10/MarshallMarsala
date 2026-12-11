"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Search, ArrowRight } from "lucide-react";
import { useAtelier } from "@/lib/context/AtelierContext";
import { BRIDAL_LOOKS } from "@/lib/data/looks";
import { COLLECTIONS } from "@/lib/data/collections";

export function SearchOverlay() {
  const { activeDrawer, closeDrawer } = useAtelier();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const isOpen = activeDrawer === "search";

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  const filteredLooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BRIDAL_LOOKS.slice(0, 4);
    return BRIDAL_LOOKS.filter(
      (look) =>
        look.title.toLowerCase().includes(q) ||
        look.categoryLabel.toLowerCase().includes(q) ||
        look.fabric.toLowerCase().includes(q) ||
        look.embroidery.toLowerCase().includes(q) ||
        look.colorTone.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Couture Catalog"
      className="fixed inset-0 z-50 flex flex-col bg-[#F8F4ED] text-[#242020]"
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between border-b border-[#E9DFD2] px-6 py-6 sm:px-10">
        <span className="text-[11px] uppercase tracking-[0.24em] text-[#641C32]">
          Search the Atelier
        </span>
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Close search"
          className="inline-flex items-center gap-2 p-2 text-xs uppercase tracking-[0.18em] text-[#242020] hover:text-[#641C32] transition-colors cursor-pointer"
        >
          Close
          <X className="h-4 w-4" strokeWidth={1.4} />
        </button>
      </div>

      {/* Search Input & Results */}
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col overflow-y-auto px-6 py-10 sm:px-10 md:py-14">
        <div className="relative border-b border-[#641C32]/30 pb-4">
          <Search
            className="absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-[#641C32]"
            strokeWidth={1.35}
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lehengas, sarees, zardozi, champagne..."
            className="w-full bg-transparent pl-9 pr-4 font-editorial text-2xl sm:text-4xl font-light text-[#242020] placeholder:text-[#A58A8D] focus:outline-none"
          />
        </div>

        {/* Categories Quick Links */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#A58A8D] mr-2">
            Collections
          </span>
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              href={`/catalog?category=${col.slug}`}
              onClick={closeDrawer}
              className="border border-[#E9DFD2] bg-white/60 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#242020] hover:border-[#641C32] hover:text-[#641C32] transition-colors"
            >
              {col.title}
            </Link>
          ))}
        </div>

        {/* Matching Looks */}
        <div className="mt-12">
          <div className="flex items-center justify-between border-b border-[#E9DFD2] pb-3">
            <h2 className="text-[11px] uppercase tracking-[0.22em] text-[#641C32]">
              {query.trim()
                ? `${filteredLooks.length} ${filteredLooks.length === 1 ? "Look" : "Looks"} Found`
                : "Curated Couture Highlights"}
            </h2>
            <Link
              href="/catalog"
              onClick={closeDrawer}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#242020] hover:text-[#641C32] transition-colors"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.35} />
            </Link>
          </div>

          {filteredLooks.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-editorial text-2xl text-[#242020]">
                No couture looks matched &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-2 text-sm text-[#A58A8D]">
                Try searching by silhouette, fabric, or browse our four signature collections.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {filteredLooks.map((look) => (
                <Link
                  key={look.slug}
                  href={`/look/${look.slug}`}
                  onClick={closeDrawer}
                  className="group block"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#E9DFD2]">
                    <Image
                      src={look.images[0]}
                      alt={look.imageAlts[0]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3.5">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#B98287]">
                      {look.archiveCode} · {look.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-editorial text-xl text-[#242020] group-hover:text-[#641C32] transition-colors">
                      {look.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
