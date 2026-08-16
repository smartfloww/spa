"use client";

import { useEffect } from "react";
import { useNavigation } from "@/lib/navigation";
import { Header } from "@/components/spa/Header";
import { Footer } from "@/components/spa/Footer";
import { HomePage } from "@/components/spa/HomePage";
import { TreatmentsPage } from "@/components/spa/TreatmentsPage";
import { PackagesPage } from "@/components/spa/PackagesPage";
import { AboutPage } from "@/components/spa/AboutPage";
import { TeamPage } from "@/components/spa/TeamPage";
import { JournalPage } from "@/components/spa/JournalPage";
import { ContactPage } from "@/components/spa/ContactPage";
import { BookPage } from "@/components/spa/BookPage";
import { ReadingProgress } from "@/components/spa/ReadingProgress";
import { FloatingContact } from "@/components/spa/FloatingContact";
import { CookieConsent } from "@/components/spa/CookieConsent";
import { TreatmentQuiz } from "@/components/spa/TreatmentQuiz";
import { WishlistDrawer } from "@/components/spa/WishlistDrawer";
import { motion, AnimatePresence } from "framer-motion";
import { initCurrencyFromStorage } from "@/lib/currency";
import { initLanguageFromStorage } from "@/lib/i18n";
import { initRecentlyViewedFromStorage } from "@/hooks/use-recently-viewed";
import { initWishlistFromStorage } from "@/lib/wishlist";

export default function Home() {
  const { currentPage } = useNavigation();

  // Initialise client-only persisted state once
  useEffect(() => {
    initCurrencyFromStorage();
    initLanguageFromStorage();
    initRecentlyViewedFromStorage();
    initWishlistFromStorage();
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "treatments":
        return <TreatmentsPage />;
      case "packages":
        return <PackagesPage />;
      case "about":
        return <AboutPage />;
      case "team":
        return <TeamPage />;
      case "journal":
        return <JournalPage />;
      case "contact":
        return <ContactPage />;
      case "book":
        return <BookPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <ReadingProgress />
      <Header />
      <main className="flex-1 pb-16 lg:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingContact />
      <CookieConsent />
      <TreatmentQuiz />
      <WishlistDrawer />
    </div>
  );
}
