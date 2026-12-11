import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { INSTAGRAM_PROFILE_URL, SOCIAL_GALLERY } from "@/lib/data/social";
import { RevealText } from "@/components/animations/RevealText";
import { RevealImage } from "@/components/animations/RevealImage";

export function InstagramGallerySection() {
  return (
    <section
      aria-labelledby="social-gallery-heading"
      className="bg-[#F8F4ED] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-[#E9DFD2]">
          <RevealText>
            <h2
              id="social-gallery-heading"
              className="font-editorial text-[clamp(2rem,3.2vw,2.9rem)] font-light text-[#3D1020]"
            >
              From the Atelier Journal
            </h2>
            <p className="mt-2 text-sm font-light text-[#242020]/75">
              Recent bridal silhouettes, embroidery studies, and real moments
              from <span className="text-[#641C32]">@marshallmarsala</span>.
            </p>
          </RevealText>

          <RevealText delay={0.1}>
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-[#641C32]/40 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#641C32] transition-colors hover:border-[#641C32] hover:bg-[#641C32] hover:text-[#F8F4ED]"
            >
              <span>Follow @marshallmarsala</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.35} />
            </a>
          </RevealText>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 sm:gap-4">
          {SOCIAL_GALLERY.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View on Marshall Marsala Instagram: ${item.caption}`}
              className="group relative block overflow-hidden bg-[#E9DFD2]"
            >
              <RevealImage delay={idx * 0.04}>
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#3D1020]/0 transition-colors duration-300 group-hover:bg-[#3D1020]/35"
                  />
                  <span className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center bg-[#F8F4ED]/90 text-[#3D1020] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} />
                  </span>
                </div>
              </RevealImage>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
