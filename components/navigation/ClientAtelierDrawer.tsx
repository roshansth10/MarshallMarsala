"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Bookmark, ShoppingBag, Calendar } from "lucide-react";
import { useAtelier } from "@/lib/context/AtelierContext";
import { getLookBySlug } from "@/lib/data/looks";

export function ClientAtelierDrawer() {
  const {
    activeDrawer,
    closeDrawer,
    savedLooks,
    toggleSavedLook,
    addToBag,
    openDrawer,
    recentEnquiries,
  } = useAtelier();

  if (activeDrawer !== "account") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Private Client Lookbook"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className="fixed inset-0 bg-[#242020]/55"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F8F4ED] text-[#242020] shadow-2xl border-l border-[#E9DFD2]">
        <div className="flex items-center justify-between border-b border-[#E9DFD2] px-6 py-6">
          <div>
            <h2 className="font-editorial text-2xl text-[#3D1020]">
              Client Lookbook
            </h2>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A58A8D]">
              Saved Silhouettes & Consultation Notes
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close client lookbook"
            className="p-2 text-[#242020] hover:text-[#641C32] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.35} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-10">
          {/* Saved Looks */}
          <div>
            <div className="flex items-center justify-between border-b border-[#E9DFD2] pb-2.5">
              <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#641C32]">
                Saved Bridal Looks ({savedLooks.length})
              </h3>
            </div>

            {savedLooks.length === 0 ? (
              <div className="py-8 text-center">
                <Bookmark
                  className="mx-auto h-6 w-6 text-[#C6A56B]"
                  strokeWidth={1.25}
                />
                <p className="mt-3 font-editorial text-xl text-[#3D1020]">
                  No saved silhouettes yet
                </p>
                <p className="mt-1.5 text-xs text-[#242020]/70">
                  Tap the bookmark icon on any ensemble to curate your personal
                  bridal board.
                </p>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-[#E9DFD2]">
                {savedLooks.map((slug) => {
                  const look = getLookBySlug(slug);
                  if (!look) return null;
                  return (
                    <li key={slug} className="flex gap-4 py-4 first:pt-0">
                      <Link
                        href={`/look/${look.slug}`}
                        onClick={closeDrawer}
                        className="relative h-24 w-18 shrink-0 overflow-hidden bg-[#E9DFD2]"
                      >
                        <Image
                          src={look.images[0]}
                          alt={look.imageAlts[0]}
                          fill
                          sizes="72px"
                          className="object-cover object-top"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[#B98287]">
                            {look.categoryLabel}
                          </p>
                          <Link
                            href={`/look/${look.slug}`}
                            onClick={closeDrawer}
                            className="font-editorial text-lg text-[#242020] hover:text-[#641C32]"
                          >
                            {look.title}
                          </Link>
                        </div>
                        <div className="flex items-center gap-4 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              addToBag({
                                slug: look.slug,
                                size: "Custom Atelier Measurements",
                              });
                              openDrawer("bag");
                            }}
                            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#641C32] hover:underline cursor-pointer"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.35} />
                            Add to Selection
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleSavedLook(slug)}
                            className="text-[11px] uppercase tracking-[0.16em] text-[#A58A8D] hover:text-[#242020] cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Recent Session Enquiries */}
          <div>
            <div className="flex items-center justify-between border-b border-[#E9DFD2] pb-2.5">
              <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#641C32]">
                Appointment Requests ({recentEnquiries.length})
              </h3>
            </div>

            {recentEnquiries.length === 0 ? (
              <p className="mt-4 text-xs leading-relaxed text-[#242020]/70">
                Your submitted private fitting and virtual styling requests will
                appear here for reference during your browser session.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {recentEnquiries.map((req) => (
                  <li
                    key={req.id}
                    className="border border-[#E9DFD2] bg-white/70 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#641C32]">
                        {req.referenceCode}
                      </span>
                      <span className="text-[11px] text-[#A58A8D]">
                        {req.consultationType}
                      </span>
                    </div>
                    <p className="mt-1 font-editorial text-lg text-[#242020]">
                      {req.fullName}
                    </p>
                    {req.eventMonth && (
                      <p className="mt-0.5 text-xs text-[#242020]/70">
                        Event: {req.eventMonth}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Atelier Account Note */}
          <div className="border border-[#E9DFD2] bg-[#E9DFD2]/30 p-5">
            <div className="flex items-center gap-2 text-[#641C32]">
              <Calendar className="h-4 w-4" strokeWidth={1.35} />
              <span className="text-[11px] uppercase tracking-[0.2em]">
                Bespoke Client Concierge
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#242020]/75">
              Saved looks and selections are stored locally in your browser. For
              a private fitting or custom bridal measurements, connect directly
              with our Kathmandu atelier.
            </p>
            <Link
              href="/contact"
              onClick={closeDrawer}
              className="mt-4 inline-block border-b border-[#641C32] pb-0.5 text-[11px] uppercase tracking-[0.2em] text-[#641C32] hover:text-[#3D1020]"
            >
              Book Private Appointment
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
