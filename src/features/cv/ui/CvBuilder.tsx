"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { DEFAULT_CV, createCvSchema } from "../domain/cv";
import { useCvStore } from "../store/cvStore";
import { CvPreview } from "./CvPreview";
import { exportElementToPdf } from "./pdfExport";
import { BuilderHeaderCard } from "./builder/BuilderHeaderCard";
import { TemplateSelectorCard } from "./builder/TemplateSelectorCard";
import { BasicsSection } from "./builder/BasicsSection";
import { ExperienceSection } from "./builder/ExperienceSection";
import { EducationSection } from "./builder/EducationSection";
import { SkillsSection } from "./builder/SkillsSection";
import type { CvFormValues } from "./builder/types";
import type { Locale } from "@/src/shared/i18n/config";
import type { AppDictionary } from "@/src/shared/i18n/types";

type CvBuilderProps = {
  dictionary: AppDictionary;
  locale: Locale;
};

export function CvBuilder({ dictionary, locale }: CvBuilderProps) {
  const hydrated = useCvStore((s) => s.hydrated);
  const cv = useCvStore((s) => s.cv);
  const setCv = useCvStore((s) => s.setCv);
  const resetStore = useCvStore((s) => s.reset);

  const [exporting, setExporting] = React.useState(false);
  const didInitRef = React.useRef(false);

  const schema = React.useMemo(
    () => createCvSchema(dictionary.builder.validation),
    [dictionary.builder.validation],
  );

  const form = useForm<CvFormValues>({
    resolver: zodResolver(schema),
    defaultValues: cv,
    mode: "onChange",
  });

  const { watch, reset } = form;

  React.useEffect(() => {
    if (!hydrated) return;
    if (didInitRef.current) return;
    reset(cv);
    didInitRef.current = true;
  }, [hydrated, reset, cv]);

  React.useEffect(() => {
    const sub = watch((value) => {
      // `watch` can emit partials during field array operations; keep store resilient.
      const next = schema.safeParse(value);
      if (next.success) setCv(next.data);
    });
    return () => sub.unsubscribe();
  }, [watch, setCv, schema]);

  const onExportPdf = async () => {
    setExporting(true);
    try {
      await exportElementToPdf({
        filename: dictionary.builder.header.pdfFilename,
        locale,
      });
    } catch {
      alert(dictionary.builder.header.popupBlocked);
    } finally {
      setExporting(false);
    }
  };

  const onReset = () => {
    resetStore();
    reset(DEFAULT_CV);
    didInitRef.current = true;
  };

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="rounded-lg border border-zinc-200 bg-white p-6 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
          {dictionary.builder.loading}
        </div>
      </div>
    );
  }

  return (
    <FormProvider {...form}>
      <div className="mx-auto w-full max-w-350 px-4 py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="w-full lg:w-130">
            <div className="space-y-6 lg:sticky lg:top-6">
              <BuilderHeaderCard
                dictionary={dictionary.builder.header}
                exporting={exporting}
                onExportPdf={onExportPdf}
                onReset={onReset}
              />
              <TemplateSelectorCard dictionary={dictionary.builder.template} />
              <BasicsSection dictionary={dictionary.builder.basics} />
              <ExperienceSection dictionary={dictionary.builder.experience} />
              <EducationSection dictionary={dictionary.builder.education} />
              <SkillsSection dictionary={dictionary.builder.skills} />
            </div>
          </div>

          <div className="w-full overflow-x-auto lg:flex-1">
            <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-black">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  {dictionary.builder.preview.title}
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400">
                  {dictionary.builder.preview.format}
                </div>
              </div>
              <CvPreview cv={cv} dictionary={dictionary} />
            </div>
          </div>
        </div>
      </div>
    </FormProvider>
  );
}

