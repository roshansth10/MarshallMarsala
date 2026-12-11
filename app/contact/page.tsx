import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Private Appointments",
  description:
    "Book an in-atelier bridal fitting in Kathmandu or a private virtual consultation with Marshall Marsala.",
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F4ED] pt-36 px-6 text-center font-editorial text-2xl text-[#3D1020]">
          Loading Atelier Concierge...
        </div>
      }
    >
      <ContactClient />
    </Suspense>
  );
}
