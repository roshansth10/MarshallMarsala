"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CoutureEnquiryRecord } from "@/lib/enquiries";

export type DrawerType = "none" | "search" | "bag" | "account" | "mobile-nav";

export interface BagItem {
  slug: string;
  size: string;
  note?: string;
  quantity: number;
}

interface AtelierContextValue {
  preloaderDone: boolean;
  markPreloaderDone: () => void;
  activeDrawer: DrawerType;
  openDrawer: (drawer: DrawerType) => void;
  closeDrawer: () => void;
  bagItems: BagItem[];
  addToBag: (item: Omit<BagItem, "quantity">) => void;
  removeFromBag: (slug: string, size: string) => void;
  updateBagQuantity: (slug: string, size: string, delta: number) => void;
  clearBag: () => void;
  totalBagCount: number;
  savedLooks: string[];
  toggleSavedLook: (slug: string) => void;
  isLookSaved: (slug: string) => boolean;
  recentEnquiries: CoutureEnquiryRecord[];
  recordEnquiry: (record: CoutureEnquiryRecord) => void;
}

const AtelierContext = createContext<AtelierContextValue | null>(null);

const BAG_STORAGE_KEY = "mm_enquiry_bag";
const SAVED_STORAGE_KEY = "mm_saved_looks";
const ENQUIRIES_STORAGE_KEY = "mm_enquiries";
const PRELOADER_SESSION_KEY = "mm_preloader_seen";

export function AtelierProvider({ children }: { children: React.ReactNode }) {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeDrawer, setActiveDrawer] = useState<DrawerType>("none");
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [savedLooks, setSavedLooks] = useState<string[]>([]);
  const [recentEnquiries, setRecentEnquiries] = useState<CoutureEnquiryRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted frontend state & skip preloader if already viewed in session or reduced motion is enabled
  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1";
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (seen || reduced) {
        setPreloaderDone(true);
      }

      const storedBag = localStorage.getItem(BAG_STORAGE_KEY);
      if (storedBag) {
        setBagItems(JSON.parse(storedBag));
      }

      const storedSaved = localStorage.getItem(SAVED_STORAGE_KEY);
      if (storedSaved) {
        setSavedLooks(JSON.parse(storedSaved));
      }

      const storedEnquiries = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      if (storedEnquiries) {
        setRecentEnquiries(JSON.parse(storedEnquiries));
      }
    } catch {
      // Ignore storage failures in restricted contexts
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore
    }
  }, [bagItems, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedLooks));
    } catch {
      // Ignore
    }
  }, [savedLooks, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(recentEnquiries));
    } catch {
      // Ignore
    }
  }, [recentEnquiries, hydrated]);

  // Lock body scroll and listen for Escape while any drawer/overlay is open
  useEffect(() => {
    if (activeDrawer === "none") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDrawer("none");
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDrawer]);

  const markPreloaderDone = useCallback(() => {
    try {
      sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
    } catch {
      // Ignore
    }
    setPreloaderDone(true);
  }, []);

  const openDrawer = useCallback((drawer: DrawerType) => {
    setActiveDrawer(drawer);
  }, []);

  const closeDrawer = useCallback(() => {
    setActiveDrawer("none");
  }, []);

  const addToBag = useCallback((item: Omit<BagItem, "quantity">) => {
    setBagItems((prev) => {
      const idx = prev.findIndex(
        (entry) => entry.slug === item.slug && entry.size === item.size
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + 1,
          note: item.note || next[idx].note,
        };
        return next;
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const removeFromBag = useCallback((slug: string, size: string) => {
    setBagItems((prev) =>
      prev.filter((entry) => !(entry.slug === slug && entry.size === size))
    );
  }, []);

  const updateBagQuantity = useCallback(
    (slug: string, size: string, delta: number) => {
      setBagItems((prev) =>
        prev
          .map((entry) =>
            entry.slug === slug && entry.size === size
              ? { ...entry, quantity: entry.quantity + delta }
              : entry
          )
          .filter((entry) => entry.quantity > 0)
      );
    },
    []
  );

  const clearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const toggleSavedLook = useCallback((slug: string) => {
    setSavedLooks((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }, []);

  const isLookSaved = useCallback(
    (slug: string) => savedLooks.includes(slug),
    [savedLooks]
  );

  const recordEnquiry = useCallback((record: CoutureEnquiryRecord) => {
    setRecentEnquiries((prev) => [record, ...prev].slice(0, 10));
  }, []);

  const totalBagCount = useMemo(
    () => bagItems.reduce((acc, item) => acc + item.quantity, 0),
    [bagItems]
  );

  const value = useMemo<AtelierContextValue>(
    () => ({
      preloaderDone,
      markPreloaderDone,
      activeDrawer,
      openDrawer,
      closeDrawer,
      bagItems,
      addToBag,
      removeFromBag,
      updateBagQuantity,
      clearBag,
      totalBagCount,
      savedLooks,
      toggleSavedLook,
      isLookSaved,
      recentEnquiries,
      recordEnquiry,
    }),
    [
      preloaderDone,
      markPreloaderDone,
      activeDrawer,
      openDrawer,
      closeDrawer,
      bagItems,
      addToBag,
      removeFromBag,
      updateBagQuantity,
      clearBag,
      totalBagCount,
      savedLooks,
      toggleSavedLook,
      isLookSaved,
      recentEnquiries,
      recordEnquiry,
    ]
  );

  return (
    <AtelierContext.Provider value={value}>{children}</AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error("useAtelier must be used inside AtelierProvider");
  }
  return ctx;
}
