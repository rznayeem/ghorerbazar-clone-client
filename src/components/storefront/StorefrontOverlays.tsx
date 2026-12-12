"use client";

import React from "react";
import MobileMenuDrawer from "./overlays/MobileMenuDrawer";
import MobileSearchDialog from "./overlays/MobileSearchDialog";
import MobileBottomNav from "./overlays/MobileBottomNav";
import FloatingSupportDock from "./overlays/FloatingSupportDock";
import StorefrontPopups from "./overlays/StorefrontPopups";
import PayNowModal from "./overlays/PayNowModal";

/**
 * Modular storefront overlay orchestrator.
 * Toast notifications are rendered globally via Sonner `<Toaster />` in `app/layout.tsx`.
 */
export default function StorefrontOverlays() {
  return (
    <>
      <MobileMenuDrawer />
      <MobileSearchDialog />
      <MobileBottomNav />
      <FloatingSupportDock />
      <StorefrontPopups />
      <PayNowModal />
    </>
  );
}
