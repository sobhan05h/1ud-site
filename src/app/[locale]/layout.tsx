import "@fontsource-variable/inter";
import "@fontsource-variable/vazirmatn";
import "../globals.css";
import type { Metadata, Viewport } from "next";
import { dirOf, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/lib/route";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import JsonLd from "@/components/seo/JsonLd";
import { MotionRoot } from "@/components/motion/context";
import BackToTop from "@/components/layout/BackToTop";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: "#070b13",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  icons: { icon: "/icon.png", apple: "/icon.png" },
  applicationName: "1UD",
  authors: [{ name: "1UD" }],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return (
    <html lang={locale} dir={dirOf(locale)} className="scroll-smooth">
      <body className="min-h-screen bg-ink-900 font-sans text-fg antialiased selection:bg-brand-electric/40">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-blue focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
        >
          {dict.common.skip}
        </a>
        <MotionRoot dir={dirOf(locale)}>
          <SiteHeader locale={locale} dict={dict} />
          <main id="main" className="relative overflow-hidden">
            {children}
          </main>
          <SiteFooter locale={locale} dict={dict} />
          <BackToTop label={dict.common.backToTop} />
        </MotionRoot>
        <JsonLd locale={locale} />
        <noscript>
          {/* Without JavaScript, motion starts hidden. Show the static content anyway. */}
          <style>{`[style*="opacity: 0;"]{opacity:1 !important}[style*="transform:"]{transform:none !important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
