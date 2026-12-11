import type { Metadata, Viewport } from "next";
import { Coming_Soon, Fredoka, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileBar } from "@/components/mobile-bar";
import { assetPath } from "@/lib/assets";
import {
  getDictionary,
  isLocale,
  locales,
} from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

const comingSoon = Coming_Soon({
  variable: "--font-coming-soon",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: "Copinstant",
  authors: [{ name: "Copinstant León" }],
  creator: "Copinstant",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  icons: {
    icon: assetPath("/icon.svg"),
    apple: assetPath("/icon.svg"),
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f5ee",
  colorScheme: "light",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${fredoka.variable} ${comingSoon.variable}`}
    >
      <body className="flex min-h-dvh flex-col pb-[4.75rem] md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          {dict.common.skipToContent}
        </a>
        <Header lang={lang} nav={dict.nav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} dict={dict} />
        <MobileBar order={dict.nav.order} call={dict.common.call} />
      </body>
    </html>
  );
}
