import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog/CatalogClient";

export const metadata: Metadata = {
  title: "The Bridal Catalogue",
  description:
    "Explore bespoke bridal lehengas, woven silk sarees, bridal ensembles, and occasion wear crafted by Marshall Marsala.",
};

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F4ED] pt-36 px-6 text-center font-editorial text-2xl text-[#3D1020]">
          Loading Marshall Marsala Couture Archive...
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
