"use client";

import React from "react";
import { SearchOverlay } from "./SearchOverlay";
import { EnquiryBagDrawer } from "./EnquiryBagDrawer";
import { ClientAtelierDrawer } from "./ClientAtelierDrawer";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function GlobalDrawers() {
  return (
    <>
      <SearchOverlay />
      <EnquiryBagDrawer />
      <ClientAtelierDrawer />
      <MobileNavDrawer />
    </>
  );
}
