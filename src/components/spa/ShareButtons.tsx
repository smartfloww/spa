"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, Link, Check, Facebook, Twitter, MessageCircle } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  description?: string;
  variant?: "inline" | "floating";
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.05-.66.149-.19.198-.698.676-.966.941-.27.27-.508.318-.756.149-.249-.099-1.054-.399-2.004-.659-.755-.262-1.272-.598-1.783-.956-.508-.357-.86-.726-1.092-1.082-.231-.357-.12-.553.068-.735.186-.18.412-.39.668-.596.256-.206.12-.39.008-.636-.11-.246-.499-1.206-.684-1.652-.18-.442-.364-.476-.499-.476-.135 0-.307-.014-.476-.014-.168 0-.442.056-.674.278-.233.223-.882.864-.882 2.12 0 1.257.917 2.468 1.045 2.639.128.171 1.814 2.775 4.394 3.893.615.305 1.094.49 1.469.626.617.201 1.177.17 1.584.09.423-.097 1.3-.498 1.484-.983.184-.485.184-.904.128-.983-.056-.08-.212-.14-.508-.248zM12.016 21.6h-.003a9.86 9.86 0 01-5.052-1.372l-.362-.215-3.754.974.998-3.652-.237-.377a9.82 9.82 0 01-1.527-5.283c.002-5.422 4.424-9.834 9.86-9.834 2.633 0 5.1 1.022 6.965 2.878a9.79 9.79 0 012.876 6.96c-.003 5.425-4.426 9.837-9.863 9.837zM20.568 3.432A11.95 11.95 0 0012.016.144C5.394.144.003 5.527 0 12.144a11.94 11.94 0 001.628 6.09L0 24l5.952-1.558a11.97 11.97 0 005.73 1.46h.004c6.62 0 12.012-5.384 12.015-12.004A11.94 11.94 0 0020.568 3.432z" />
    </svg>
  );
}

export function ShareButtons({ title, description, variant = "inline" }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [floatingOpen, setFloatingOpen] = useState(false);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = description ? `${title} — ${description}` : title;

  const handleFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      "facebook-share",
      "width=580,height=360"
    );
  };

  const handleTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      "twitter-share",
      "width=580,height=360"
    );
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`,
      "whatsapp-share"
    );
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareItems = [
    {
      label: "Facebook",
      icon: <Facebook className="w-4 h-4" />,
      onClick: handleFacebook,
    },
    {
      label: "Twitter",
      icon: <Twitter className="w-4 h-4" />,
      onClick: handleTwitter,
    },
    {
      label: "WhatsApp",
      icon: <WhatsAppIcon className="w-4 h-4" />,
      onClick: handleWhatsApp,
    },
    {
      label: copied ? "Copied!" : "Copy Link",
      icon: copied ? <Check className="w-4 h-4 text-olive" /> : <Link className="w-4 h-4" />,
      onClick: handleCopyLink,
    },
  ];

  if (variant === "floating") {
    return (
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        <AnimatePresence>
          {floatingOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="bg-card border border-border/60 shadow-lg p-2 flex flex-col gap-1"
            >
              {shareItems.map((item) => (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className="flex items-center gap-3 px-3 py-2 text-sm text-warm-charcoal hover:bg-secondary/50 transition-colors min-h-[44px] w-full justify-start"
                  aria-label={item.label}
                >
                  {item.icon}
                  <span className="text-xs">{item.label}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setFloatingOpen(!floatingOpen)}
          className="w-12 h-12 bg-terracotta hover:bg-terracotta/90 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
          aria-label="Share"
          aria-expanded={floatingOpen}
        >
          <Share2 className="w-5 h-5" />
        </button>
      </div>
    );
  }

  // Inline variant
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-muted-foreground tracking-wider uppercase">Share</span>
      <div className="flex items-center gap-1">
        {shareItems.map((item) => (
          <button
            key={item.label}
            onClick={item.onClick}
            className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-terracotta hover:bg-terracotta/10 transition-all duration-200 rounded-full"
            aria-label={item.label}
            title={item.label}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
