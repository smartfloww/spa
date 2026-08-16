"use client";

import { useLanguage, setLanguage, type Language } from "@/lib/i18n";

/**
 * Compact English / Tagalog language toggle.
 * Critical for the Filipino market — many guests prefer Tagalog.
 */
export function LanguageToggle({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const lang = useLanguage();

  const handleToggle = (next: Language) => {
    setLanguage(next);
  };

  if (variant === "mobile") {
    return (
      <div className="py-4 border-b border-border/50">
        <div className="flex items-center justify-between mb-3">
          <span className="text-foreground text-lg">Language</span>
          <span className="text-terracotta font-medium text-sm uppercase tracking-wider">
            {lang === "en" ? "English" : "Tagalog"}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(["en", "tl"] as Language[]).map((code) => (
            <button
              key={code}
              onClick={() => handleToggle(code)}
              className={`flex flex-col items-center py-3 border text-xs transition-colors uppercase tracking-wider ${
                lang === code
                  ? "border-terracotta bg-terracotta/5 text-terracotta font-medium"
                  : "border-border text-muted-foreground hover:border-terracotta/50"
              }`}
            >
              <span className="font-serif text-base mb-0.5 normal-case">
                {code === "en" ? "EN" : "TL"}
              </span>
              <span>{code === "en" ? "English" : "Tagalog"}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center border border-border/60 rounded-none overflow-hidden" role="group" aria-label="Language selector">
      {(["en", "tl"] as Language[]).map((code) => (
        <button
          key={code}
          onClick={() => handleToggle(code)}
          aria-pressed={lang === code}
          aria-label={`Switch to ${code === "en" ? "English" : "Tagalog"}`}
          className={`px-2.5 py-1 text-[11px] font-medium tracking-wide transition-colors min-h-[36px] flex items-center ${
            lang === code
              ? "bg-terracotta text-white"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
