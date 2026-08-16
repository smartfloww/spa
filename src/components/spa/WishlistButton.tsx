"use client";

import { useState, useSyncExternalStore } from "react";
import { Heart } from "lucide-react";
import { useWishlist, toggleWishlist, isWishlisted } from "@/lib/wishlist";

interface WishlistButtonProps {
  treatmentId: string;
  variant?: "icon" | "pill";
  className?: string;
  ariaLabel?: string;
}

/**
 * Subscribe to a single boolean "saved" state for a specific treatment ID.
 * Returns false on the server and during the first client paint, then the
 * real value after hydration — avoiding any SSR/CSR mismatch warnings.
 */
function useIsSaved(treatmentId: string): boolean {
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
    () => isWishlisted(treatmentId),
    () => false, // server snapshot — always false (no wishlist on server)
  );
}

/**
 * Wishlist toggle button — saves a treatment to the user's wishlist (localStorage).
 * Two variants:
 *   - icon: heart icon only, used inline on treatment cards
 *   - pill: "Save" / "Saved" with heart icon, used in modal/header
 */
export function WishlistButton({
  treatmentId,
  variant = "icon",
  className = "",
  ariaLabel,
}: WishlistButtonProps) {
  // Use the hook so we re-render when wishlist changes anywhere
  const wishlist = useWishlist();
  const [animate, setAnimate] = useState(false);
  // Read directly to avoid SSR/CSR mismatch — useSyncExternalStore returns
  // false on server and during initial render, then the real value after hydration.
  const saved = useIsSaved(treatmentId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(treatmentId);
    if (!saved) {
      setAnimate(true);
      window.setTimeout(() => setAnimate(false), 400);
    }
  };

  if (variant === "icon") {
    return (
      <button
        onClick={handleClick}
        aria-label={ariaLabel || (saved ? "Remove from wishlist" : "Save to wishlist")}
        aria-pressed={saved}
        className={`relative inline-flex items-center justify-center w-10 h-10 transition-colors focus-ring ${
          saved
            ? "text-terracotta"
            : "text-muted-foreground hover:text-terracotta"
        } ${className}`}
      >
        <Heart
          className={`w-5 h-5 transition-all ${saved ? "fill-terracotta" : "fill-none"} ${
            animate ? "heart-fill-animate" : ""
          }`}
        />
      </button>
    );
  }

  // pill variant
  return (
    <button
      onClick={handleClick}
      aria-label={ariaLabel || (saved ? "Remove from wishlist" : "Save to wishlist")}
      aria-pressed={saved}
      className={`inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wider uppercase border transition-colors min-h-[44px] focus-ring ${
        saved
          ? "border-terracotta bg-terracotta/5 text-terracotta"
          : "border-border text-muted-foreground hover:border-terracotta hover:text-terracotta"
      } ${className}`}
    >
      <Heart
        className={`w-4 h-4 transition-all ${saved ? "fill-terracotta" : "fill-none"} ${
          animate ? "heart-fill-animate" : ""
        }`}
      />
      {saved ? "Saved" : "Save"}
    </button>
  );
}
