import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";

export function resolveLocale(lang: string): Locale {
  if (!hasLocale(lang)) {
    notFound();
  }

  return lang;
}
