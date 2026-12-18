import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { PersonData } from "@/components/PersonData";
import { SkipLink } from "@/components/SkipLink";
import { getDictionary } from "@/content";
import { Effects } from "@/effects/Effects";
import { isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import "@/styles/globals.css";

const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  authors: [{ name: site.name, url: site.url }],
};

export const viewport: Viewport = { themeColor: "#ecefec", colorScheme: "light" };

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = getDictionary(lang);

  return (
    <html lang={lang} className={sans.variable}>
      <body>
        <SkipLink label={text.nav.skip} />
        <Header locale={lang} nav={text.nav} language={text.language} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Effects />
        <PersonData />
      </body>
    </html>
  );
}
