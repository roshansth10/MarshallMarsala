"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bookmark, Check, Expand, ShoppingBag, X } from "lucide-react";
import type { BridalLook } from "@/lib/data/looks";
import { useAtelier } from "@/lib/context/AtelierContext";

const SIZE_OPTIONS = [
  "Custom Atelier Measurements",
  "XS",
  "S",
  "M",
  "L",
  "XL",
];

export function LookDetailClient({
  look,
  relatedLooks,
}: {
  look: BridalLook;
  relatedLooks: BridalLook[];
}) {
  const { addToBag, openDrawer, isLookSaved, toggleSavedLook } = useAtelier();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(SIZE_OPTIONS[0]);
  const [customNote, setCustomNote] = useState("");
  const [justAdded, setJustAdded] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const saved = isLookSaved(look.slug);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomOpen]);

  const handleAddToBag = () => {
    addToBag({
      slug: look.slug,
      size: selectedSize,
      note: customNote.trim() || undefined,
    });
    setJustAdded(true);
    openDrawer("bag");
    window.setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <div className="bg-[#F8F4ED] pt-28 md:pt-36 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A58A8D]"
        >
          <Link href="/" className="hover:text-[#641C32]">
            Home
          </Link>
          <span>/</span>
          <Link href="/catalog" className="hover:text-[#641C32]">
            Catalog
          </Link>
          <span>/</span>
          <Link
            href={`/catalog?category=${look.category}`}
            className="hover:text-[#641C32]"
          >
            {look.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#641C32]">{look.archiveCode}</span>
        </nav>

        {/* Main 2-Column Editorial Product View */}
        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Gallery */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E9DFD2]">
              <Image
                src={look.images[activeImageIdx]}
                alt={look.imageAlts[activeImageIdx] ?? look.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Inspect garment in full screen"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 border border-[#F8F4ED]/70 bg-[#242020]/50 px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] text-[#F8F4ED] hover:bg-[#3D1020] transition-colors cursor-pointer"
              >
                <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
                <span>Inspect</span>
              </button>
            </div>

            {look.images.length > 1 && (
              <div className="mt-4 flex gap-4">
                {look.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View photograph ${idx + 1}`}
                    className={`relative aspect-[3/4] w-24 overflow-hidden border transition-opacity cursor-pointer ${
                      activeImageIdx === idx
                        ? "border-[#641C32] opacity-100"
                        : "border-[#E9DFD2] opacity-65 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={look.imageAlts[idx] ?? look.title}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Bespoke Details & Consultation Actions */}
          <div className="lg:col-span-5 lg:pt-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B98287]">
              {look.archiveCode} · {look.categoryLabel}
            </p>
            <h1 className="mt-3 font-editorial text-[clamp(2.1rem,3.4vw,3.1rem)] font-light leading-[1.1] text-[#3D1020]">
              {look.title}
            </h1>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#641C32]">
              {look.availability}
            </p>

            <div className="mt-6 h-px w-full bg-[#E9DFD2]" />

            <p className="mt-6 text-sm sm:text-base leading-[1.8] text-[#242020]/85 font-light">
              {look.description}
            </p>

            {/* Specifications */}
            <dl className="mt-8 space-y-4 border-y border-[#E9DFD2] py-6 text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#A58A8D]">
                  Textiles
                </dt>
                <dd className="text-[#242020] sm:text-right">{look.fabric}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#A58A8D]">
                  Craftsmanship
                </dt>
                <dd className="text-[#242020] sm:text-right">{look.embroidery}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#A58A8D]">
                  Colour Family
                </dt>
                <dd className="text-[#242020] sm:text-right">{look.colorTone}</dd>
              </div>
            </dl>

            {/* Craft Notes */}
            <div className="mt-6">
              <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#641C32]">
                Atelier Notes
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#242020]/80 font-light">
                {look.craftNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#C6A56B]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sizing / Tailoring Selector */}
            <div className="mt-8">
              <label className="block text-[11px] uppercase tracking-[0.2em] text-[#641C32]">
                Sizing &amp; Fit
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`border px-4 py-2 text-xs tracking-[0.12em] transition-colors cursor-pointer ${
                      selectedSize === size
                        ? "border-[#3D1020] bg-[#3D1020] text-[#F8F4ED]"
                        : "border-[#E9DFD2] bg-white/50 text-[#242020] hover:border-[#641C32]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Customisation Note */}
            <div className="mt-6">
              <label
                htmlFor="custom-note"
                className="block text-[11px] uppercase tracking-[0.2em] text-[#A58A8D]"
              >
                Bespoke Colour or Veil Note (Optional)
              </label>
              <textarea
                id="custom-note"
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="E.g., prefer deeper wine tone, longer veil drape, or September ceremony..."
                className="mt-2 w-full border border-[#E9DFD2] bg-white/60 px-3.5 py-2.5 text-sm text-[#242020] placeholder:text-[#A58A8D] focus:border-[#641C32] focus:outline-none"
              />
            </div>

            {/* Primary Actions */}
            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={handleAddToBag}
                className="flex w-full items-center justify-center gap-2.5 bg-[#3D1020] px-6 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F8F4ED] hover:bg-[#641C32] transition-colors cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={1.5} />
                    <span>Added to Selection</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" strokeWidth={1.4} />
                    <span>Add to Enquiry Selection</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href={`/contact?look=${look.slug}`}
                  className="flex items-center justify-center gap-2 border border-[#641C32] px-5 py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#641C32] hover:bg-[#641C32] hover:text-[#F8F4ED] transition-colors"
                >
                  <span>Book Private Fitting</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.35} />
                </Link>

                <button
                  type="button"
                  onClick={() => toggleSavedLook(look.slug)}
                  className={`flex items-center justify-center gap-2 border px-5 py-3.5 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    saved
                      ? "border-[#C6A56B] bg-[#E9DFD2]/60 text-[#3D1020]"
                      : "border-[#E9DFD2] text-[#242020] hover:border-[#641C32]"
                  }`}
                >
                  <Bookmark
                    className="h-3.5 w-3.5"
                    strokeWidth={1.4}
                    fill={saved ? "currentColor" : "none"}
                  />
                  <span>{saved ? "Saved in Lookbook" : "Save Look"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Couture Looks */}
        {relatedLooks.length > 0 && (
          <section className="mt-24 border-t border-[#E9DFD2] pt-16">
            <div className="flex items-end justify-between">
              <h2 className="font-editorial text-3xl font-light text-[#3D1020]">
                Companion Silhouettes
              </h2>
              <Link
                href="/catalog"
                className="text-[11px] uppercase tracking-[0.2em] text-[#641C32] hover:text-[#3D1020]"
              >
                Full Archive
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {relatedLooks.map((item) => (
                <Link
                  key={item.slug}
                  href={`/look/${item.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E9DFD2]">
                    <Image
                      src={item.images[0]}
                      alt={item.imageAlts[0]}
                      fill
                      sizes="(max-width: 640px) 100vw, 31vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#B98287]">
                    {item.archiveCode} · {item.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-editorial text-xl text-[#242020] group-hover:text-[#641C32]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Zoom Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen garment view"
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#240B14]/92 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom view"
            className="absolute top-6 right-6 p-2 text-[#F8F4ED] hover:text-[#E4D2A8] cursor-pointer"
          >
            <X className="h-6 w-6" strokeWidth={1.35} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[86vh] w-full max-w-3xl"
          >
            <Image
              src={look.images[activeImageIdx]}
              alt={look.imageAlts[activeImageIdx] ?? look.title}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
