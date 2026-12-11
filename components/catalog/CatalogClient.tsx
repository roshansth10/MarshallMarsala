"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Bookmark, Search, ShoppingBag, X } from "lucide-react";
import { COLLECTIONS, type CollectionSlug } from "@/lib/data/collections";
import { BRIDAL_LOOKS, type PaletteTone } from "@/lib/data/looks";
import { useAtelier } from "@/lib/context/AtelierContext";

const TONE_FILTERS: Array<"all" | PaletteTone> = [
  "all",
  "Crimson & Wine",
  "Blush & Ivory",
  "Champagne Gold",
];

export function CatalogClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isLookSaved, toggleSavedLook, addToBag, openDrawer } = useAtelier();

  const initialCat = searchParams.get("category") ?? "all";
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [selectedTone, setSelectedTone] = useState<"all" | PaletteTone>("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const paramCat = searchParams.get("category") ?? "all";
    setSelectedCategory(paramCat);
  }, [searchParams]);

  const activeCollection = COLLECTIONS.find((c) => c.slug === selectedCategory);

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    if (slug === "all") {
      router.replace("/catalog", { scroll: false });
    } else {
      router.replace(`/catalog?category=${slug}`, { scroll: false });
    }
  };

  const filteredLooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BRIDAL_LOOKS.filter((look) => {
      if (selectedCategory !== "all" && look.category !== selectedCategory) {
        return false;
      }
      if (selectedTone !== "all" && look.colorTone !== selectedTone) {
        return false;
      }
      if (q) {
        const hay = `${look.title} ${look.categoryLabel} ${look.fabric} ${look.embroidery} ${look.colorTone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedTone, searchQuery]);

  const resetAll = () => {
    setSelectedTone("all");
    setSearchQuery("");
    handleCategoryChange("all");
  };

  return (
    <div className="bg-[#F8F4ED] pt-28 md:pt-36 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Page Header */}
        <header className="border-b border-[#E9DFD2] pb-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B98287]">
            Marshall Marsala Couture Archive
          </p>
          <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-editorial text-[clamp(2.4rem,4.4vw,3.9rem)] font-light leading-[1.08] text-[#3D1020]">
                {activeCollection ? activeCollection.title : "The Bridal Catalogue"}
              </h1>
              <p className="mt-4 max-w-2xl text-sm sm:text-base font-light text-[#242020]/78">
                {activeCollection
                  ? activeCollection.description
                  : "Explore our bridal lehengas, woven silk sarees, and ceremonial couture ensembles—each handcrafted to measure upon private consultation."}
              </p>
            </div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A58A8D] shrink-0">
              {filteredLooks.length}{" "}
              {filteredLooks.length === 1 ? "Silhouette" : "Silhouettes"}
            </p>
          </div>
        </header>

        {/* Filter & Search Bar */}
        <div className="mt-8 flex flex-col gap-6 border-b border-[#E9DFD2] pb-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                selectedCategory === "all"
                  ? "border-[#3D1020] bg-[#3D1020] text-[#F8F4ED]"
                  : "border-[#E9DFD2] bg-transparent text-[#242020] hover:border-[#641C32]"
              }`}
            >
              All Collections
            </button>
            {COLLECTIONS.map((col) => {
              const active = selectedCategory === (col.slug as CollectionSlug);
              return (
                <button
                  key={col.slug}
                  type="button"
                  onClick={() => handleCategoryChange(col.slug)}
                  className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                    active
                      ? "border-[#3D1020] bg-[#3D1020] text-[#F8F4ED]"
                      : "border-[#E9DFD2] bg-transparent text-[#242020] hover:border-[#641C32]"
                  }`}
                >
                  {col.title}
                </button>
              );
            })}
          </div>

          {/* Palette Filter + Inline Search */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#A58A8D] mr-1">
                Palette:
              </span>
              {TONE_FILTERS.map((tone) => (
                <button
                  key={tone}
                  type="button"
                  onClick={() => setSelectedTone(tone)}
                  className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    selectedTone === tone
                      ? "bg-[#E9DFD2] text-[#3D1020]"
                      : "text-[#242020]/70 hover:text-[#641C32]"
                  }`}
                >
                  {tone === "all" ? "All Tones" : tone}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72 border-b border-[#641C32]/30 pb-2">
              <Search
                className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#641C32]"
                strokeWidth={1.35}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by fabric or embroidery..."
                className="w-full bg-transparent pl-7 pr-6 text-sm text-[#242020] placeholder:text-[#A58A8D] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[#A58A8D] hover:text-[#3D1020] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Catalogue Grid */}
        {filteredLooks.length === 0 ? (
          <div className="py-24 text-center">
            <h2 className="font-editorial text-3xl font-light text-[#3D1020]">
              No silhouettes match your current filter.
            </h2>
            <p className="mt-3 text-sm text-[#242020]/70 font-light">
              Reset your filters to view the complete Marshall Marsala bridal archive.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-8 border border-[#641C32] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#641C32] hover:bg-[#641C32] hover:text-[#F8F4ED] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {filteredLooks.map((look) => {
              const saved = isLookSaved(look.slug);
              return (
                <article key={look.slug} className="group flex flex-col">
                  <div className="relative">
                    <Link href={`/look/${look.slug}`} className="block">
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E9DFD2]">
                        <Image
                          src={look.images[0]}
                          alt={look.imageAlts[0]}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 31vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() => toggleSavedLook(look.slug)}
                      aria-label={
                        saved
                          ? `Remove ${look.title} from saved looks`
                          : `Save ${look.title} to lookbook`
                      }
                      className={`absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer ${
                        saved
                          ? "border-[#C6A56B] bg-[#3D1020] text-[#E4D2A8]"
                          : "border-[#F8F4ED]/65 bg-[#242020]/35 text-[#F8F4ED] hover:bg-[#3D1020]"
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        strokeWidth={1.4}
                        fill={saved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <div className="mt-4 flex-1 flex flex-col justify-between border-b border-[#E9DFD2] pb-5">
                    <div>
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#B98287]">
                        <span>
                          {look.archiveCode} · {look.categoryLabel}
                        </span>
                        <span className="text-[#A58A8D]">{look.colorTone}</span>
                      </div>
                      <h2 className="mt-2 font-editorial text-2xl font-light text-[#242020] group-hover:text-[#641C32] transition-colors">
                        <Link href={`/look/${look.slug}`}>{look.title}</Link>
                      </h2>
                      <p className="mt-1.5 text-xs text-[#242020]/70 font-light">
                        {look.fabric}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4">
                      <Link
                        href={`/look/${look.slug}`}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#641C32] hover:text-[#3D1020]"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.35} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          addToBag({
                            slug: look.slug,
                            size: "Custom Atelier Measurements",
                          });
                          openDrawer("bag");
                        }}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#242020]/80 hover:text-[#641C32] transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.35} />
                        <span>Add to Selection</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
