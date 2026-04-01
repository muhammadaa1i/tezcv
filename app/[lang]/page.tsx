import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/src/shared/ui/Button";
import { getDictionary } from "@/src/shared/i18n/getDictionary";
import { localePath } from "@/src/shared/i18n/path";
import { resolveLocale } from "@/src/shared/i18n/resolveLocale";

export async function generateMetadata(
  props: { params: Promise<{ lang: string }> },
): Promise<Metadata> {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return {
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
  };
}

export default async function Home(props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params;
  const locale = resolveLocale(lang);
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10 sm:py-16">
      <header className="flex flex-col gap-6">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
          {dict.home.badge}
        </div>
        <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {dict.home.title}
        </h1>
        <p className="max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg sm:leading-8">
          {dict.home.description}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={localePath(locale, "/builder")} className="w-full sm:w-auto">
            <Button className="w-full">{dict.home.startButton}</Button>
          </Link>
          <Link href={localePath(locale, "/builder")} className="w-full sm:w-auto">
            <Button variant="secondary" className="w-full">
              {dict.home.templatesButton}
            </Button>
          </Link>
        </div>
      </header>

      <section className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Feature
          title={dict.home.features.formTitle}
          desc={dict.home.features.formDescription}
        />
        <Feature
          title={dict.home.features.previewTitle}
          desc={dict.home.features.previewDescription}
        />
        <Feature
          title={dict.home.features.pdfTitle}
          desc={dict.home.features.pdfDescription}
        />
      </section>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        {title}
      </div>
      <div className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {desc}
      </div>
    </div>
  );
}
