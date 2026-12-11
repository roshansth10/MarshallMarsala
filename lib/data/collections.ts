export type CollectionSlug =
  | "bridal-lehengas"
  | "designer-sarees"
  | "bridal-ensembles"
  | "occasion-wear";

export interface CollectionCategory {
  slug: CollectionSlug;
  title: string;
  editorialSubtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const COLLECTIONS: CollectionCategory[] = [
  {
    slug: "bridal-lehengas",
    title: "Bridal Lehengas",
    editorialSubtitle: "Heirloom Velvet & Hand-Embroidered Silhouettes",
    description:
      "Architectural panels sculpted in pure raw silk and velvet, finished with traditional zardozi, dabka, and delicate hand-applied floral work.",
    image: "/assets/images/collections/bridal-lehengas.jpg",
    imageAlt:
      "Bride wearing a deep crimson bridal lehenga with gold-bordered tulle veil and heritage kundan jewelry",
  },
  {
    slug: "designer-sarees",
    title: "Designer Sarees",
    editorialSubtitle: "Woven Zari Borders & Fluid Drapery",
    description:
      "Timeless bridal sarees woven in rich crimson and champagne silks, celebrating luminous brocade motifs and fluid, effortless movement.",
    image: "/assets/images/collections/designer-sarees.jpg",
    imageAlt:
      "Bride draped in a royal crimson silk designer saree with intricate gold brocade motifs and layered pearls",
  },
  {
    slug: "bridal-ensembles",
    title: "Bridal Ensembles",
    editorialSubtitle: "Coordinated Ceremonial & Trousseau Sets",
    description:
      "Curated ceremonial ensembles pairing hand-embroidered cholis, layered dupattas, and custom silhouettes crafted for each wedding ritual.",
    image: "/assets/images/collections/bridal-ensembles.jpg",
    imageAlt:
      "Bride in a deep crimson hand-embroidered bridal ensemble accented with emerald and kundan jewelry",
  },
  {
    slug: "occasion-wear",
    title: "Occasion Wear",
    editorialSubtitle: "Evening Couture & Reception Statements",
    description:
      "Luminous hand-sequined silhouettes and softened pastel weaves designed for sangeet evenings, intimate receptions, and modern celebrations.",
    image: "/assets/images/collections/occasion-wear.jpg",
    imageAlt:
      "Couture evening lehenga shimmering with delicate hand-sewn sequins and botanical embroidery",
  },
];

export function getCollectionBySlug(slug: string): CollectionCategory | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
