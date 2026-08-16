"use client";

import { useSyncExternalStore } from "react";
import { Heart } from "lucide-react";
import { getWishlistCount } from "@/lib/wishlist";
import { useUIStore } from "@/lib/ui-store";

/**
 * Compact heart-icon button for the header that opens the wishlist drawer.
 * Shows a small count badge when items are saved.
 *
 * Uses useSyncExternalStore with a server snapshot of 0 to avoid SSR/CSR mismatch.
 */
function useWishlistCount(): number {
  return useSyncExternalStore(
    (cb) => {
      if (typeof window === "undefined") return () => {};
      window.addEventListener("anila:wishlist-change", cb);
      window.addEventListener("storage", (e) => {
        if (e.key === "anila-wishlist") cb();
      });
      return () => {
        window.removeEventListener("anila:wishlist-change", cb);
      };
    },
    () => getWishlistCount(),
    () => 0,
  );
}

export function WishlistHeaderButton({
  isHomeHero = false,
}: {
  isHomeHero?: boolean;
}) {
  const setWishlistOpen = useUIStore((s) => s.setWishlistOpen);
  const count = useWishlistCount();
  const hasItems = count > 0;

  return (
    <button
      onClick={() => setWishlistOpen(true)}
      aria-label={`Open wishlist${hasItems ? `, ${count} saved treatments` : ""}`}
      className={`relative p-1.5 transition-colors focus-ring ${
        isHomeHero
          ? "text-cream/85 hover:text-cream"
          : "text-muted-foreground hover:text-terracotta"
      }`}
    >
      <Heart
        className={`w-4 h-4 ${hasItems ? "fill-terracotta text-terracotta" : ""}`}
      />
      {hasItems && (
        <span
          className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 flex items-center justify-center bg-terracotta text-white text-[10px] font-semibold rounded-full"
          aria-hidden="true"
        >
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}
