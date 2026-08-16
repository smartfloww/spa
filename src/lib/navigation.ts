import { create } from "zustand";

export type PageId =
  | "home"
  | "treatments"
  | "packages"
  | "about"
  | "team"
  | "journal"
  | "contact"
  | "book";

interface NavigationState {
  currentPage: PageId;
  previousPage: PageId | null;
  navigate: (page: PageId) => void;
  isTransitioning: boolean;
}

export const useNavigation = create<NavigationState>((set) => ({
  currentPage: "home",
  previousPage: null,
  isTransitioning: false,
  navigate: (page) =>
    set((state) => {
      if (state.currentPage === page) return state;
      return {
        previousPage: state.currentPage,
        currentPage: page,
        isTransitioning: true,
      };
    }),
}));

export const PAGE_TITLES: Record<PageId, string> = {
  home: "Home",
  treatments: "Treatments",
  packages: "Packages",
  about: "About",
  team: "Our Team",
  journal: "Journal",
  contact: "Contact",
  book: "Book Now",
};
