"use client";

import { create } from "zustand";

type UiState = {
  isMobileNavOpen: boolean;
  isCartOpen: boolean;
  activeLightboxIndex: number | null;
};

type UiActions = {
  openMobileNav: () => void;
  closeMobileNav: () => void;
  openCart: () => void;
  closeCart: () => void;
  openLightbox: (index: number) => void;
  closeLightbox: () => void;
};

export type UiStore = UiState & UiActions;

export const useUiStore = create<UiStore>((set) => ({
  isMobileNavOpen: false,
  isCartOpen: false,
  activeLightboxIndex: null,
  openMobileNav: () => set({ isMobileNavOpen: true }),
  closeMobileNav: () => set({ isMobileNavOpen: false }),
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  openLightbox: (index) => set({ activeLightboxIndex: index }),
  closeLightbox: () => set({ activeLightboxIndex: null }),
}));
