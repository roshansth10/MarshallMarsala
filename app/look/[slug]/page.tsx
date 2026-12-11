import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BRIDAL_LOOKS,
  getLookBySlug,
  getRelatedLooks,
} from "@/lib/data/looks";
import { LookDetailClient } from "@/components/catalog/LookDetailClient";

export function generateStaticParams() {
  return BRIDAL_LOOKS.map((look) => ({ slug: look.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const look = getLookBySlug(slug);
  if (!look) {
    return { title: "Look Not Found" };
  }
  return {
    title: look.title,
    description: look.description,
  };
}

export default async function LookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const look = getLookBySlug(slug);

  if (!look) {
    notFound();
  }

  const relatedLooks = getRelatedLooks(look.slug, look.category);

  return <LookDetailClient look={look} relatedLooks={relatedLooks} />;
}
