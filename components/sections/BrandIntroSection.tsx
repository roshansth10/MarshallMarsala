import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/animations/RevealText";
import { RevealImage } from "@/components/animations/RevealImage";

export function BrandIntroSection() {
  return (
    <section
      aria-labelledby="brand-intro-heading"
      className="bg-[#F8F4ED] text-[#242020] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetrical Editorial Text Column */}
          <div className="lg:col-span-5 lg:pr-6">
            <RevealText>
              <h2
                id="brand-intro-heading"
                className="font-editorial text-[clamp(2.15rem,3.6vw,3.4rem)] font-light leading-[1.12] tracking-[-0.01em] text-[#3D1020]"
              >
                Crafted for Moments That Last{" "}
                <em className="italic font-normal">Forever.</em>
              </h2>
              <div className="mt-7 h-px w-14 bg-[#C6A56B]" />
            </RevealText>

            <RevealText delay={0.1}>
              <p className="mt-8 text-base leading-[1.8] text-[#242020]/85 font-light">
                At Marshall Marsala, every bridal silhouette begins as an
                intimate dialogue between heritage craft and contemporary grace.
                From hand-drawn embroidery layouts to the gentle fall of silk
                organza, each ensemble is sculpted to feel distinctly yours.
              </p>
              <p className="mt-5 text-base leading-[1.8] text-[#242020]/80 font-light">
                Designed in our Kathmandu atelier, our couture pieces unite
                time-honoured zardozi artistry with refined modern proportions,
                creating heirlooms worthy of the most luminous day of your life.
              </p>

              <div className="mt-10">
                <Link
                  href="/story"
                  className="group inline-flex items-center gap-3 border-b border-[#641C32] pb-1.5 text-[11px] font-sans uppercase tracking-[0.22em] text-[#641C32] transition-colors hover:border-[#C6A56B] hover:text-[#3D1020]"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.35}
                  />
                </Link>
              </div>
            </RevealText>
          </div>

          {/* Asymmetrical Editorial Portrait Plate */}
          <div className="lg:col-span-6 lg:col-start-7">
            <RevealImage>
              <div className="relative aspect-[4/5] w-full bg-[#E9DFD2]">
                <Image
                  src="/assets/images/editorial/brand-intro.jpg"
                  alt="Bride seated by natural window light in an intricately embroidered deep burgundy velvet lehenga"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                />
              </div>
            </RevealImage>
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#A58A8D]">
              <span>The Couture House</span>
              <span>Kathmandu Atelier</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
