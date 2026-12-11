"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, User, Menu } from "lucide-react";
import { useAtelier } from "@/lib/context/AtelierContext";
import { gsap, prefersReducedMotion, registerGSAP, useGSAP } from "@/lib/gsap";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "CATALOG", href: "/catalog" },
  { label: "CONTACT", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { preloaderDone, openDrawer, totalBagCount, savedLooks } = useAtelier();
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      if (!isHome || !preloaderDone || prefersReducedMotion()) return;
      registerGSAP();
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", clearProps: "transform" }
      );
    },
    { dependencies: [isHome, preloaderDone] }
  );

  const solidHeader = !isHome || scrolled;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solidHeader
          ? "bg-[#3D1020]/96 border-b border-[#C6A56B]/20 shadow-[0_6px_28px_rgba(36,16,24,0.18)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto grid h-20 md:h-24 max-w-[1480px] grid-cols-3 items-center px-5 sm:px-8 lg:px-12">
        {/* Left Navigation */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => openDrawer("mobile-nav")}
            aria-label="Open navigation menu"
            className="inline-flex md:hidden items-center justify-center p-2 -ml-2 text-[#F8F4ED] hover:text-[#E4D2A8] transition-colors"
          >
            <Menu className="h-5 w-5" strokeWidth={1.35} />
          </button>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[11px] font-sans font-normal tracking-[0.22em] uppercase transition-colors duration-300 ${
                    active
                      ? "text-[#E4D2A8]"
                      : "text-[#F8F4ED]/95 hover:text-[#E4D2A8]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px bg-[#C6A56B] transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center Official Marshall Marsala Logo */}
        <div className="flex justify-center">
          <Link
            href="/"
            aria-label="Marshall Marsala Home"
            className="inline-flex items-center justify-center py-1 transition-opacity duration-300 hover:opacity-90"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/brand/marshall-logo.png"
              alt="Marshall Marsala"
              width={752}
              height={432}
              fetchPriority="high"
              className={`h-12 sm:h-14 md:h-[60px] w-auto object-contain transition-all duration-300 ${
                solidHeader
                  ? ""
                  : "drop-shadow-[0_2px_12px_rgba(36,12,20,0.55)]"
              }`}
            />
          </Link>
        </div>

        {/* Right Atelier Utilities: Account, Search, Shopping Bag */}
        <div className="flex items-center justify-end gap-4 sm:gap-5 md:gap-6">
          <button
            type="button"
            onClick={() => openDrawer("account")}
            aria-label="Client Atelier & Saved Looks"
            className="relative inline-flex items-center justify-center p-1.5 text-[#F8F4ED]/95 hover:text-[#E4D2A8] transition-colors cursor-pointer"
          >
            <User className="h-[19px] w-[19px]" strokeWidth={1.35} />
            {savedLooks.length > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-1 right-1 h-1.5 w-1.5 bg-[#C6A56B]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => openDrawer("search")}
            aria-label="Search Couture Catalog"
            className="inline-flex items-center justify-center p-1.5 text-[#F8F4ED]/95 hover:text-[#E4D2A8] transition-colors cursor-pointer"
          >
            <Search className="h-[19px] w-[19px]" strokeWidth={1.35} />
          </button>

          <button
            type="button"
            onClick={() => openDrawer("bag")}
            aria-label="Couture Enquiry Bag"
            className="relative inline-flex items-center justify-center p-1.5 -mr-1.5 text-[#F8F4ED]/95 hover:text-[#E4D2A8] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.35} />
            {totalBagCount > 0 && (
              <span className="ml-1.5 text-[10px] font-sans tracking-[0.12em] text-[#E4D2A8]">
                ({totalBagCount})
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
