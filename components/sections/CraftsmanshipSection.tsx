import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/animations/RevealText";
import { RevealImage } from "@/components/animations/RevealImage";

const CRAFT_PILLARS = [
  {
    number: "01",
    title: "Hand-Worked Zardozi & Resham",
    detail:
      "Each bodice and kalidar panel is mapped to custom proportions before master artisans hand-stitch antique metallic threads, pearls, and fine silk resham.",
  },
  {
    number: "02",
    title: "Pure Handwoven Silks & Organza",
    detail:
      "Selected for luminous weight and ceremonial drape—from rich mulberry brocades and micro silk velvets to sheer, weightless organza veils.",
  },
  {
    number: "03",
    title: "Bespoke Silhouettes & Finishing",
    detail:
      "Tailored across multiple fittings in our Kathmandu atelier, with hand-finished hems, balanced borders, and custom veil lengths proportioned to the bride.",
  },
];

export function CraftsmanshipSection() {
  return (
    <section
      aria-labelledby="craftsmanship-heading"
      className="bg-[#3D1020] text-[#F8F4ED] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Macro Visual Composition */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-5 items-end">
            <div className="col-span-7">
              <RevealImage>
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#240B14]">
                  <Image
                    src="/assets/images/craftsmanship/craft-main.jpg"
                    alt="Close-up of traditional bridal henna, sculpted gold temple bangles, and woven crimson-gold silk"
                    fill
                    sizes="(max-width: 1024px) 58vw, 28vw"
                    className="object-cover object-center"
                  />
                </div>
              </RevealImage>
            </div>
            <div className="col-span-5 pb-6 sm:pb-10">
              <RevealImage delay={0.12}>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#240B14] border border-[#C6A56B]/25">
                  <Image
                    src="/assets/images/craftsmanship/craft-detail.jpg"
                    alt="Macro detail of hand-embroidered pearl lattice and gold zardozi floral motifs on deep crimson bridal silk"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover object-center"
                  />
                </div>
              </RevealImage>
              <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#E4D2A8]/75">
                Zardozi &amp; Pearl Detail
              </p>
            </div>
          </div>

          {/* Right Editorial Craft Notes */}
          <div className="lg:col-span-5 lg:col-start-8">
            <RevealText>
              <h2
                id="craftsmanship-heading"
                className="font-editorial text-[clamp(2.2rem,3.6vw,3.35rem)] font-light leading-[1.12] text-[#F8F4ED]"
              >
                The Intimacy of{" "}
                <em className="italic font-normal text-[#E4D2A8]">
                  Handcraft.
                </em>
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#E9DFD2]/80 font-light">
                True couture lives in the details noticed up close—the quiet
                weight of a border, the spacing of a hand-knotted bead, and the
                precision of a tailored shoulder line.
              </p>
            </RevealText>

            <div className="mt-10 divide-y divide-[#C6A56B]/25 border-t border-b border-[#C6A56B]/25">
              {CRAFT_PILLARS.map((pillar) => (
                <RevealText key={pillar.number} className="py-6">
                  <div className="flex gap-5">
                    <span className="font-editorial text-xl text-[#C6A56B] shrink-0">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-editorial text-2xl font-light text-[#F8F4ED]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#E9DFD2]/75 font-light">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </RevealText>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/story"
                className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#E4D2A8] hover:text-[#F8F4ED] transition-colors"
              >
                <span>Inside the Kathmandu Atelier</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.35}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
