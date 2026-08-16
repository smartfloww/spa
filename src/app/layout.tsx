import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/spa/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ANILA — A Filipino Wellness House | BGC, Taguig",
  description:
    "ANILA is a contemporary Filipino wellness house in Bonifacio Global City, where traditional Filipino healing meets evidence-based practice. Massage, facials, body treatments, and signature packages.",
  keywords: [
    "ANILA",
    "spa",
    "wellness",
    "BGC",
    "Taguig",
    "Manila",
    "Philippines",
    "massage",
    "facial",
    "hilot",
    "Filipino wellness",
  ],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "ANILA — A Filipino Wellness House",
    description:
      "Where traditional Filipino healing meets contemporary practice. BGC, Taguig.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
