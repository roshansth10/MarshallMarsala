import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/animations/RevealText";
import { RevealImage } from "@/components/animations/RevealImage";

export const metadata: Metadata = {
  title: "Our Story & Atelier",
  description:
    "Inside the Marshall Marsala bridal couture atelier in Kathmandu—heritage craftsmanship, bespoke styling, and heirloom silhouettes.",
};

const ATELIER_STEPS = [
  {
    step: "01",
    title: "Private Discovery & Silhouette Direction",
    copy: "Your journey begins with an unhurried one-on-one consultation in Kathmandu or virtually. Together we explore colour palettes, ceremony lighting, embroidery density, and personal proportions.",
  },
  {
    step: "02",
    title: "Artisan Handwork & Textile Selection",
    copy: "Once your silk, organza, or velvet base is dyed to custom shade, master embroiderers map zardozi, resham, and floral motifs across individual panels prior to construction.",
  },
  {
    step: "03",
    title: "Sculpted Fittings & Final Heirloom Finishing",
    copy: "Precision fittings refine waist structure, sleeve contour, and veil drape so every layer moves effortlessly throughout your celebrations.",
  },
];

export default function StoryPage() {
  return (
    <div className="bg-[#F8F4ED] pt-28 md:pt-36">
      {/* Editorial Intro */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-20 md:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <RevealText>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B98287]">
                The House of Marshall Marsala
              </p>
              <h1 className="mt-4 font-editorial text-[clamp(2.4rem,4.4vw,4rem)] font-light leading-[1.08] text-[#3D1020]">
                Where Bridal Heritage Meets{" "}
                <em className="italic font-normal">Quiet Elegance.</em>
              </h1>
              <div className="mt-7 h-px w-16 bg-[#C6A56B]" />
              <p className="mt-8 text-base leading-[1.85] text-[#242020]/85 font-light">
                Born in Kathmandu as a dedicated bridal destination and couture
                house, Marshall Marsala creates ceremonial ensembles defined by
                depth of colour, disciplined embroidery, and effortless
                femininity.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-[#242020]/80 font-light">
                We believe a bridal garment should never overpower the bride.
                Instead, every border, bead, and silk fold is composed to frame
                her presence—feeling timeless in person today and treasured as an
                heirloom decades from now.
              </p>
            </RevealText>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <RevealImage>
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9DFD2]">
                <Image
                  src="/assets/images/editorial/brand-intro.jpg"
                  alt="Marshall Marsala couture bridal lehenga in deep wine velvet by natural window light"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
            </RevealImage>
          </div>
        </div>
      </section>

      {/* Deep Wine Process Section */}
      <section className="bg-[#3D1020] text-[#F8F4ED] py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <RevealText>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A56B]">
              The Bespoke Process
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2rem,3.4vw,3.1rem)] font-light text-[#F8F4ED]">
              From Sketch to Final Fitting
            </h2>
          </RevealText>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 border-t border-[#C6A56B]/25 pt-12">
            {ATELIER_STEPS.map((item) => (
              <RevealText key={item.step}>
                <span className="font-editorial text-3xl text-[#C6A56B]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-editorial text-2xl font-light text-[#F8F4ED]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E9DFD2]/80 font-light">
                  {item.copy}
                </p>
              </RevealText>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-5 border-t border-[#C6A56B]/25 pt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-[#E4D2A8] bg-transparent px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F8F4ED] hover:bg-[#F8F4ED] hover:text-[#3D1020] transition-colors"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.35} />
            </Link>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-4 py-4 text-[11px] uppercase tracking-[0.22em] text-[#E4D2A8] hover:text-[#F8F4ED] transition-colors"
            >
              <span>Explore Catalogue</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.35} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
