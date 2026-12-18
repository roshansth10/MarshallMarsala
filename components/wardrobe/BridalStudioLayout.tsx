"use client";

import React from "react";

interface BridalStudioLayoutProps {
  leftCollection: React.ReactNode;
  centerStage: React.ReactNode;
  rightPersonalization: React.ReactNode;
}

export function BridalStudioLayout({
  leftCollection,
  centerStage,
  rightPersonalization,
}: BridalStudioLayoutProps) {
  return (
    <div className="mt-10 lg:mt-12 grid grid-cols-1 gap-10 md:grid-cols-[25%_45%_30%] md:gap-0 xl:grid-cols-[24%_48%_28%] lg:items-stretch">
      {/* Mobile: #2 | Desktop: Left — dress selection */}
      <div className="order-2 md:order-none md:pr-6 lg:pr-8 xl:pr-10 md:border-r border-[#E9DFD2] pt-8 md:pt-0 border-t md:border-t-0">
        {leftCollection}
      </div>

      {/* Mobile: #1 (Model first) | Desktop: Centre — 3D stage */}
      <div className="order-1 md:order-none md:px-6 lg:px-8 xl:px-10">
        {centerStage}
      </div>

      {/* Mobile: #3 | Desktop: Right — colour shade & personalisation */}
      <div className="order-3 md:order-none md:pl-6 lg:pl-8 xl:pl-10 md:border-l border-[#E9DFD2] pt-8 md:pt-0 border-t md:border-t-0 mt-10 md:mt-0">
        {rightPersonalization}
      </div>
    </div>
  );
}
