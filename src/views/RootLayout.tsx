import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { MotionFlag } from "@/components/MotionFlag";
import { PersonData } from "@/components/PersonData";
import { SkipLink } from "@/components/SkipLink";
import { getDictionary } from "@/content";
import { Effects } from "@/effects/Effects";
import { Transitions } from "@/effects/Transitions";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import "@/styles/globals.css";

const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  authors: [{ name: site.name, url: site.url }],
};

export const rootViewport: Viewport = { themeColor: "#ecefec", colorScheme: "light" };

export function RootLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  const text = getDictionary(locale);

  return (
    <html lang={locale} className={sans.variable} suppressHydrationWarning>
      <body>
        <MotionFlag />
        <SkipLink label={text.nav.skip} />
        <Header locale={locale} nav={text.nav} language={text.language} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Effects />
        <Transitions />
        <PersonData />
      </body>
    </html>
  );
}
