import "server-only";
import type { Locale } from "./config";
import type { AppDictionary } from "./types";
import uz from "@/src/shared/i18n/dictionaries/uz";
import en from "@/src/shared/i18n/dictionaries/en";
import ru from "@/src/shared/i18n/dictionaries/ru";

const dictionaries: Record<Locale, AppDictionary> = {
  uz,
  en,
  ru,
};

export async function getDictionary(locale: Locale): Promise<AppDictionary> {
  return dictionaries[locale];
}
