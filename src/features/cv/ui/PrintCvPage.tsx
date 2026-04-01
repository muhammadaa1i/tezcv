"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useCvStore } from "@/src/features/cv/store/cvStore";
import { CvPreview } from "@/src/features/cv/ui/CvPreview";
import { Button } from "@/src/shared/ui/Button";
import type { AppDictionary } from "@/src/shared/i18n/types";

type PrintCvPageProps = {
  dictionary: AppDictionary;
};

export function PrintCvPage({ dictionary }: PrintCvPageProps) {
  return (
    <React.Suspense fallback={<PrintFallback loadingText={dictionary.print.loading} />}>
      <PrintInner dictionary={dictionary} />
    </React.Suspense>
  );
}

function PrintInner({ dictionary }: PrintCvPageProps) {
  const params = useSearchParams();
  const filename = params.get("filename") ?? dictionary.print.defaultFilename;

  const hydrated = useCvStore((s) => s.hydrated);
  const cv = useCvStore((s) => s.cv);

  React.useEffect(() => {
    document.title = dictionary.print.pageTitle;
  }, [dictionary.print.pageTitle]);

  React.useEffect(() => {
    if (!hydrated) return;

    const t = window.setTimeout(() => window.print(), 400);
    return () => window.clearTimeout(t);
  }, [hydrated]);

  return (
    <div className="print-page-root min-h-screen bg-white text-zinc-900">
      <style>{printCss}</style>

      <div className="no-print border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-5xl space-y-3 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-medium">{filename}</div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" onClick={() => window.print()}>
                {dictionary.print.printSaveButton}
              </Button>
              <Button variant="ghost" onClick={() => window.close()}>
                {dictionary.print.closeButton}
              </Button>
            </div>
          </div>
          <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100">
            <strong className="font-semibold">{dictionary.print.warningTitle} </strong>
            {dictionary.print.warningBody}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {!hydrated ? (
          <div className="text-sm text-zinc-600">{dictionary.print.loading}</div>
        ) : (
          <div className="print-sheet">
            <CvPreview cv={cv} dictionary={dictionary} forPrint />
          </div>
        )}
      </main>
    </div>
  );
}

function PrintFallback({ loadingText }: { loadingText: string }) {
  return <div className="min-h-screen bg-white px-4 py-8 text-sm text-zinc-600">{loadingText}</div>;
}

const printCss = `
  @page { size: A4; margin: 12mm; }
  html, body { background: #fff !important; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .no-print { display: block; }
  .print-sheet { width: 210mm; margin: 0 auto; }
  @media print {
    .no-print { display: none !important; }
    html, body { margin: 0; min-height: auto !important; height: auto !important; }
    .print-page-root { min-height: auto !important; }
    .print-page-root main { padding-top: 0 !important; padding-bottom: 0 !important; }
    .print-sheet { width: 100%; max-width: 186mm; margin: 0 auto; min-height: unset !important; }
  }
`;
