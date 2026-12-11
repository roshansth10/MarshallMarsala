import type { CollectionSlug } from "./collections";

export type PaletteTone = "Crimson & Wine" | "Blush & Ivory" | "Champagne Gold";

export interface BridalLook {
  slug: string;
  archiveCode: string;
  title: string;
  category: CollectionSlug;
  categoryLabel: string;
  colorTone: PaletteTone;
  fabric: string;
  embroidery: string;
  availability: string;
  description: string;
  craftNotes: string[];
  images: string[];
  imageAlts: string[];
  aspectClass: string;
  featuredOnHome: boolean;
}

export const BRIDAL_LOOKS: BridalLook[] = [
  {
    slug: "champagne-organza-zari-saree",
    archiveCode: "MM-01",
    title: "Champagne Organza Zari Saree",
    category: "designer-sarees",
    categoryLabel: "Designer Sarees",
    colorTone: "Champagne Gold",
    fabric: "Pure Silk Organza & Satin Tissue",
    embroidery: "Resham Floral Scallop & Antique Zari Edging",
    availability: "Made to Order · Upon Consultation",
    description:
      "Luminous champagne silk organza bordered with fine tonal resham embroidery and delicate gold threadwork, paired with a tailored raw-silk blouse for daytime ceremonies and intimate vows.",
    craftNotes: [
      "Hand-embroidered floral border across the six-yard pallu",
      "Tailored silk-satin blouse with custom sleeve proportions",
      "Available in bespoke champagne, warm ivory, and muted blush dyes",
    ],
    images: [
      "/assets/images/looks/look-01.jpg",
      "/assets/images/looks/look-04.jpg",
    ],
    imageAlts: [
      "Bride seated outdoors wearing a champagne gold embroidered saree with deep crimson rose bouquet",
      "Close portrait of the champagne gold organza saree paired with garnet beads and bridal mehndi",
    ],
    aspectClass: "aspect-[4/5]",
    featuredOnHome: true,
  },
  {
    slug: "royal-wine-velvet-lehenga",
    archiveCode: "MM-02",
    title: "Royal Wine Velvet Bridal Lehenga",
    category: "bridal-lehengas",
    categoryLabel: "Bridal Lehengas",
    colorTone: "Crimson & Wine",
    fabric: "Micro Silk Velvet & Handloom Net",
    embroidery: "Heritage Zardozi, Architectural Jaal & Gota Borders",
    availability: "Made to Order · Upon Consultation",
    description:
      "Deep wine velvet panels richly worked in antique gold zardozi architectural motifs, accompanied by a sheer lattice-embroidered veil edged in scalloped crimson borders.",
    craftNotes: [
      "Twenty-four kalis hand-stitched for graceful ceremonial volume",
      "Double dupatta styling with velvet shoulder drape and sheer veil",
      "Custom hem-to-waist tailoring over 10–12 atelier weeks",
    ],
    images: [
      "/assets/images/looks/look-03.jpg",
      "/assets/images/craftsmanship/craft-detail.jpg",
    ],
    imageAlts: [
      "Full-length bridal look in a deep wine velvet lehenga with intricate gold zardozi borders under palace arches",
      "Macro detail of pearl and gold zardozi hand embroidery on deep crimson silk",
    ],
    aspectClass: "aspect-[3/4]",
    featuredOnHome: true,
  },
  {
    slug: "plum-silk-brocade-saree",
    archiveCode: "MM-03",
    title: "Plum Silk Heritage Brocade Saree",
    category: "designer-sarees",
    categoryLabel: "Designer Sarees",
    colorTone: "Crimson & Wine",
    fabric: "Pure Mulberry Silk Brocade",
    embroidery: "Woven Silver-Gold Botanical Motifs & Tissue Pallu",
    availability: "Made to Order · Upon Consultation",
    description:
      "A rich plum-burgundy mulberry silk weave illuminated by intricate silver-gold floral butis and a grand woven border, finished with a sheer crimson bridal veil.",
    craftNotes: [
      "Handloom-inspired botanical pallu woven with metallic silk yarns",
      "Structured elbow-length silk blouse with matching border cuffs",
      "Lightweight drape engineered for effortless evening wear",
    ],
    images: ["/assets/images/looks/look-05.jpg"],
    imageAlts: [
      "Bride wearing a plum-burgundy brocade silk saree with luminous antique gold floral weaving",
    ],
    aspectClass: "aspect-[3/4]",
    featuredOnHome: true,
  },
  {
    slug: "ivory-rose-temple-silk-saree",
    archiveCode: "MM-04",
    title: "Ivory & Rose Temple Border Saree",
    category: "bridal-ensembles",
    categoryLabel: "Bridal Ensembles",
    colorTone: "Blush & Ivory",
    fabric: "Kanchipuram-Style Pure Silk",
    embroidery: "Pearl-Beaded Sleeve Detailing & Contrast Temple Border",
    availability: "Made to Order · Upon Consultation",
    description:
      "Warm ivory pure silk framed by a traditional rose-magenta temple border and paired with a jewel-toned hand-beaded blouse accented with delicate pearl florals.",
    craftNotes: [
      "Hand-beaded pearl lattice along neckline and sleeve cuffs",
      "Crisp woven temple border contrasting warm ivory body",
      "Tailored to individual draping preference and jewelry layering",
    ],
    images: ["/assets/images/looks/look-02.jpg"],
    imageAlts: [
      "Portrait of a bride in a warm ivory silk saree with rose-pink temple border and pearl-beaded blouse",
    ],
    aspectClass: "aspect-[3/4]",
    featuredOnHome: true,
  },
  {
    slug: "burnished-velvet-bridal-ensemble",
    archiveCode: "MM-05",
    title: "Burnished Velvet & Wine Shawl Ensemble",
    category: "bridal-ensembles",
    categoryLabel: "Bridal Ensembles",
    colorTone: "Crimson & Wine",
    fabric: "Crushed Silk Velvet & Sheer Chiffon Veil",
    embroidery: "Paisley Dabka & Matte Metallic Floral Work",
    availability: "Made to Order · Upon Consultation",
    description:
      "Warm burnished bronze silk velvet sculpted with antique paisley zardozi along the sleeves and paired with a deep wine embroidered shawl and crimson veil.",
    craftNotes: [
      "Coordinated bridal and ceremonial drape palette",
      "Intricate paisley and floral motifs worked in metallic thread",
      "Bespoke color consultation available at the Kathmandu atelier",
    ],
    images: ["/assets/images/looks/look-06.jpg"],
    imageAlts: [
      "Ceremonial portrait showcasing burnished bronze silk velvet embroidery and deep wine floral velvet drape",
    ],
    aspectClass: "aspect-[3/4]",
    featuredOnHome: true,
  },
  {
    slug: "crimson-gold-tissue-drape",
    archiveCode: "MM-06",
    title: "Crimson & Gold Zari Tissue Drape",
    category: "occasion-wear",
    categoryLabel: "Occasion Wear",
    colorTone: "Crimson & Wine",
    fabric: "Pure Silk Brocade & Zari Border",
    embroidery: "Woven Gold Polka Buti & Broad Zari Pallu",
    availability: "Made to Order · Upon Consultation",
    description:
      "Radiant vermilion-crimson silk scattered with fine gold motifs and anchored by a broad antique zari border, styled with sculpted puff sleeves for festive rituals.",
    craftNotes: [
      "Broad woven gold zari border across pleated drape and cuffs",
      "Sculpted magenta raw-silk blouse with custom sleeve finish",
      "Ideal for wedding ceremonies, receptions, and celebratory evenings",
    ],
    images: ["/assets/images/looks/look-08.jpg"],
    imageAlts: [
      "Editorial portrait in a crimson and antique gold zari silk saree framed by natural woodland light",
    ],
    aspectClass: "aspect-[4/5]",
    featuredOnHome: true,
  },
  {
    slug: "garnet-kundan-organza-look",
    archiveCode: "MM-07",
    title: "Champagne Tissue & Garnet Drape",
    category: "occasion-wear",
    categoryLabel: "Occasion Wear",
    colorTone: "Champagne Gold",
    fabric: "Tissue Silk & Sheer Organza",
    embroidery: "Delicate Cutdana & Tonal Floral Vine",
    availability: "Made to Order · Upon Consultation",
    description:
      "Warm champagne tissue softly layered with tonal cutdana vine embroidery, crafted to catch candlelight at engagement dinners and sangeet gatherings.",
    craftNotes: [
      "Fine tonal sequin and cutdana floral border",
      "Softly structured blouse with custom back neckline",
      "Bespoke dupatta length tailored to client height",
    ],
    images: ["/assets/images/looks/look-04.jpg"],
    imageAlts: [
      "Bride smiling in a champagne tissue saree with delicate floral embroidery and hennaed hands",
    ],
    aspectClass: "aspect-[3/4]",
    featuredOnHome: false,
  },
  {
    slug: "saffron-silk-festive-drape",
    archiveCode: "MM-08",
    title: "Saffron & Crimson Silk Festive Drape",
    category: "occasion-wear",
    categoryLabel: "Occasion Wear",
    colorTone: "Champagne Gold",
    fabric: "Handwoven Silk & Brocade",
    embroidery: "Traditional Paisley Brocade Border",
    availability: "Made to Order · Upon Consultation",
    description:
      "Golden saffron silk paired with a crimson brocade blouse and floral zari borders, capturing the warmth and radiance of daytime wedding rituals.",
    craftNotes: [
      "Luminous saffron-gold weave with woven floral motifs",
      "Contrast crimson brocade blouse with gold border trim",
      "Available with custom blouse and veil pairings",
    ],
    images: ["/assets/images/looks/look-07.jpg"],
    imageAlts: [
      "Festive bridal portrait in golden saffron silk paired with a crimson brocade blouse",
    ],
    aspectClass: "aspect-[3/4]",
    featuredOnHome: false,
  },
];

export function getLookBySlug(slug: string): BridalLook | undefined {
  return BRIDAL_LOOKS.find((look) => look.slug === slug);
}

export function getRelatedLooks(currentSlug: string, category: CollectionSlug): BridalLook[] {
  const sameCategory = BRIDAL_LOOKS.filter(
    (l) => l.slug !== currentSlug && l.category === category
  );
  const others = BRIDAL_LOOKS.filter(
    (l) => l.slug !== currentSlug && l.category !== category
  );
  return [...sameCategory, ...others].slice(0, 3);
}
