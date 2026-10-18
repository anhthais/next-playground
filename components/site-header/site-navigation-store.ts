'use client';

import { create } from 'zustand';

import type { HeaderMode } from './navigation-state';

interface NavigationState {
  headerMode: HeaderMode;
  mobileOpen: boolean;
  setHeaderMode: (mode: HeaderMode) => void;
  setMobileOpen: (open: boolean) => void;
  closeMobile: () => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  headerMode: 'top',
  mobileOpen: false,
  setHeaderMode: (headerMode) => set({ headerMode }),
  setMobileOpen: (mobileOpen) => set({ mobileOpen }),
  closeMobile: () => set({ mobileOpen: false }),
}));
