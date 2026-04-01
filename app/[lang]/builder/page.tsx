import type { Metadata } from "next";
import { CvBuilder } from "@/src/features/cv/ui/CvBuilder";
import { getDictionary } from "@/src/shared/i18n/getDictionary";
import { resolveLocale } from "@/src/shared/i18n/resolveLocale";

export async function generateMetadata(
  props: { params: Promise<{ lang: string }> },
): Promise<Metadata> {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return {
    title: dict.meta.builderTitle,
    description: dict.meta.builderDescription,
  };
}

export default async function BuilderPage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return <CvBuilder dictionary={dict} locale={locale} />;
}
