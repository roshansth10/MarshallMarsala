"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useAtelier } from "@/lib/context/AtelierContext";
import { getLookBySlug } from "@/lib/data/looks";

export function EnquiryBagDrawer() {
  const {
    activeDrawer,
    closeDrawer,
    bagItems,
    updateBagQuantity,
    removeFromBag,
  } = useAtelier();

  if (activeDrawer !== "bag") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Couture Enquiry Selection"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className="fixed inset-0 bg-[#242020]/55 transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F8F4ED] text-[#242020] shadow-2xl border-l border-[#E9DFD2]">
        <div className="flex items-center justify-between border-b border-[#E9DFD2] px-6 py-6">
          <div>
            <h2 className="font-editorial text-2xl text-[#3D1020]">
              Couture Selection
            </h2>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A58A8D]">
              For Private Appointment & Bespoke Enquiry
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close couture bag"
            className="p-2 text-[#242020] hover:text-[#641C32] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.35} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {bagItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <p className="font-editorial text-2xl text-[#3D1020]">
                Your selection is currently empty.
              </p>
              <p className="mt-3 max-w-xs text-sm text-[#242020]/70 font-light">
                Explore our bridal silhouettes to curate pieces for your private
                atelier consultation.
              </p>
              <Link
                href="/catalog"
                onClick={closeDrawer}
                className="mt-8 inline-flex items-center gap-2 border border-[#641C32] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#641C32] hover:bg-[#641C32] hover:text-[#F8F4ED] transition-colors"
              >
                Explore Catalog
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E9DFD2]">
              {bagItems.map((item) => {
                const look = getLookBySlug(item.slug);
                if (!look) return null;
                return (
                  <li key={`${item.slug}-${item.size}`} className="py-5 first:pt-0">
                    <div className="flex gap-4">
                      <Link
                        href={`/look/${look.slug}`}
                        onClick={closeDrawer}
                        className="relative h-28 w-20 shrink-0 overflow-hidden bg-[#E9DFD2]"
                      >
                        <Image
                          src={look.images[0]}
                          alt={look.imageAlts[0]}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/look/${look.slug}`}
                              onClick={closeDrawer}
                              className="font-editorial text-lg leading-snug text-[#242020] hover:text-[#641C32]"
                            >
                              {look.title}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromBag(item.slug, item.size)}
                              aria-label={`Remove ${look.title}`}
                              className="p-1 text-[#A58A8D] hover:text-[#641C32] transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.35} />
                            </button>
                          </div>
                          <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#B98287]">
                            {item.size}
                          </p>
                          {item.note && (
                            <p className="mt-1 text-xs text-[#242020]/70 line-clamp-2">
                              Note: {item.note}
                            </p>
                          )}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-[11px] uppercase tracking-[0.14em] text-[#A58A8D]">
                            Made to Order
                          </span>
                          <div className="inline-flex items-center border border-[#E9DFD2]">
                            <button
                              type="button"
                              onClick={() =>
                                updateBagQuantity(item.slug, item.size, -1)
                              }
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#242020] hover:text-[#641C32] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateBagQuantity(item.slug, item.size, 1)
                              }
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#242020] hover:text-[#641C32] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {bagItems.length > 0 && (
          <div className="border-t border-[#E9DFD2] bg-[#E9DFD2]/35 px-6 py-6">
            <p className="text-xs leading-relaxed text-[#242020]/75">
              Every Marshall Marsala piece is bespoke tailored upon private
              consultation. Proceed to share your curated looks with our stylists.
            </p>
            <Link
              href="/contact?from=bag"
              onClick={closeDrawer}
              className="mt-5 flex w-full items-center justify-center gap-2.5 bg-[#3D1020] px-6 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F8F4ED] hover:bg-[#641C32] transition-colors"
            >
              Proceed to Consultation
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.4} />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
