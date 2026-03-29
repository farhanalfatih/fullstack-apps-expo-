import { create } from "zustand";

type UIState = {
  showHeader: boolean;
  showTabBar: boolean;
  lastScrollY: number;

  setHeader: (v: boolean) => void;
  setTabBar: (v: boolean) => void;
  setLastScrollY: (y: number) => void;
};

export const useNavbarStore = create<UIState>((set) => ({
  showHeader: true,
  showTabBar: true,
  lastScrollY: 0,

  setHeader: (v) => set({ showHeader: v }),
  setTabBar: (v) => set({ showTabBar: v }),
  setLastScrollY: (y) => set({ lastScrollY: y }),
}));