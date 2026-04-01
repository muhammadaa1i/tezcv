import { Button } from "@/src/shared/ui/Button";
import type { BuilderDictionary } from "./types";

type BuilderHeaderCardProps = {
  dictionary: BuilderDictionary["header"];
  exporting: boolean;
  onExportPdf: () => void;
  onReset: () => void;
};

export function BuilderHeaderCard({
  dictionary,
  exporting,
  onExportPdf,
  onReset,
}: BuilderHeaderCardProps) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {dictionary.title}
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {dictionary.description}
          </p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:shrink-0">
          <Button
            variant="secondary"
            onClick={onExportPdf}
            disabled={exporting}
            title={dictionary.exportHint}
            className="w-full sm:w-auto"
          >
            {exporting ? dictionary.exportingButton : dictionary.exportButton}
          </Button>
          <Button variant="ghost" onClick={onReset} className="w-full sm:w-auto">
            {dictionary.resetButton}
          </Button>
        </div>
      </div>
    </div>
  );
}
