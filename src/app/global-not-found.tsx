import type { Metadata } from "next";
import { Coming_Soon, Fredoka, Inter } from "next/font/google";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Icon } from "@/components/icons";
import { MobileBar } from "@/components/mobile-bar";
import { es } from "@/lib/dictionaries/es";
import "./globals.css";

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
  title: "Página no encontrada · Copinstant",
  description:
    "No encontramos la página que buscabas. Vuelve al inicio de Copinstant o pásate por nuestra copistería en León.",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${fredoka.variable} ${comingSoon.variable}`}
    >
      <body className="flex min-h-dvh flex-col pb-[4.75rem] md:pb-0">
        <Header lang="es" nav={es.nav} />
        <main id="main" className="flex-1">
          <section className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="grid-paper absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
            />
            <div className="container-page relative flex min-h-[55vh] flex-col justify-center py-20">
              <p className="eyebrow">404</p>
              <h1 className="display-lg mt-5 max-w-2xl">
                {es.notFound.title}
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted">
                {es.notFound.description}
              </p>
              <Link href="/es" className="btn btn-primary mt-8 self-start">
                <Icon name="arrow-left" size={17} />
                {es.notFound.cta}
              </Link>
            </div>
          </section>
        </main>
        <Footer lang="es" dict={es} />
        <MobileBar order={es.nav.order} call={es.common.call} />
      </body>
    </html>
  );
}
