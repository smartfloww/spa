import { create } from "zustand";

/**
 * Global UI state shared across components that need to react to each other
 * (e.g. FloatingContact repositioning when the cookie banner is visible).
 */
interface UIState {
  /** Whether the cookie consent banner is currently visible on screen */
  cookieBannerVisible: boolean;
  setCookieBannerVisible: (v: boolean) => void;

  /** Whether the treatment recommendation quiz modal is open */
  quizOpen: boolean;
  setQuizOpen: (v: boolean) => void;

  /** Whether the wishlist drawer is open */
  wishlistOpen: boolean;
  setWishlistOpen: (v: boolean) => void;

  /** Whether the gift card modal is open */
  giftCardOpen: boolean;
  setGiftCardOpen: (v: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  cookieBannerVisible: false,
  setCookieBannerVisible: (v) => set({ cookieBannerVisible: v }),

  quizOpen: false,
  setQuizOpen: (v) => set({ quizOpen: v }),

  wishlistOpen: false,
  setWishlistOpen: (v) => set({ wishlistOpen: v }),

  giftCardOpen: false,
  setGiftCardOpen: (v) => set({ giftCardOpen: v }),
}));
