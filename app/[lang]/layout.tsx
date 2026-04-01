import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { LOCALES } from "@/src/shared/i18n/config";
import { getDictionary } from "@/src/shared/i18n/getDictionary";
import { LanguageSwitcher } from "@/src/shared/i18n/LanguageSwitcher";
import { localePath } from "@/src/shared/i18n/path";
import { resolveLocale } from "@/src/shared/i18n/resolveLocale";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(
  props: { params: Promise<{ lang: string }> },
): Promise<Metadata> {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return {
    title: dict.meta.siteTitle,
    description: dict.meta.siteDescription,
  };
}

export default async function LocaleLayout(props: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
        <div className="flex min-h-full flex-col">
          <header className="border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4">
                <Link href={localePath(locale, "/")} className="text-sm font-semibold tracking-tight">
                  {dict.layout.brand}
                </Link>
                <nav className="hidden items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300 sm:flex">
                  <Link href={localePath(locale, "/")} className="hover:text-zinc-900 dark:hover:text-zinc-50">
                    {dict.layout.homeLink}
                  </Link>
                  <Link
                    href={localePath(locale, "/builder")}
                    className="hover:text-zinc-900 dark:hover:text-zinc-50"
                  >
                    {dict.layout.builderLink}
                  </Link>
                </nav>
              </div>
              <LanguageSwitcher
                currentLocale={locale}
                localeNames={dict.layout.localeNames}
                label={dict.layout.languageLabel}
              />
            </div>
          </header>
          <main className="flex-1">{props.children}</main>
        </div>
      </body>
    </html>
  );
}
