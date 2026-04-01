"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "./config";

type LanguageSwitcherProps = {
  currentLocale: Locale;
  localeNames: Record<Locale, string>;
  label: string;
};

function buildLocaleHref(pathname: string, locale: Locale) {
  const parts = pathname.split("/");
  if (parts.length > 1) {
    parts[1] = locale;
  }
  const nextPath = parts.join("/") || `/${locale}`;
  return nextPath;
}

export function LanguageSwitcher({
  currentLocale,
  localeNames,
  label,
}: LanguageSwitcherProps) {
  const pathname = usePathname();

  return (
    <div className="inline-flex w-full flex-wrap items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-2 py-1 text-xs shadow-sm sm:w-auto sm:justify-start dark:border-zinc-800 dark:bg-zinc-950">
      <span className="px-1 text-zinc-600 dark:text-zinc-300">{label}</span>
      {LOCALES.map((locale) => {
        const active = currentLocale === locale;

        return (
          <Link
            key={locale}
            href={buildLocaleHref(pathname, locale)}
            className={[
              "rounded-full px-2 py-1 transition",
              active
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800",
            ].join(" ")}
          >
            {localeNames[locale]}
          </Link>
        );
      })}
    </div>
  );
}
