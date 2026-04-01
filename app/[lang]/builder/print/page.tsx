import { getDictionary } from "@/src/shared/i18n/getDictionary";
import { resolveLocale } from "@/src/shared/i18n/resolveLocale";
import { PrintCvPage } from "../../../../src/features/cv/ui/PrintCvPage";

export default async function PrintPage(props: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return <PrintCvPage dictionary={dict} />;
}
