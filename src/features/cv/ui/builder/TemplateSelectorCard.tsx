import { useFormContext, useWatch } from "react-hook-form";
import type { CvTemplateId } from "../../domain/cv";
import { Field } from "@/src/shared/ui/Field";
import type { BuilderDictionary, CvFormValues } from "./types";

type TemplateSelectorCardProps = {
  dictionary: BuilderDictionary["template"];
};

export function TemplateSelectorCard({ dictionary }: TemplateSelectorCardProps) {
  const { control, setValue } = useFormContext<CvFormValues>();
  const templateId = useWatch({ control, name: "templateId" });

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <Field label={dictionary.label}>
        <select
          className="h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
          value={templateId}
          onChange={(e) =>
            setValue("templateId", e.target.value as CvTemplateId, {
              shouldDirty: true,
              shouldTouch: true,
              shouldValidate: true,
            })
          }
        >
          <option value="classic">{dictionary.classic}</option>
          <option value="modern">{dictionary.modern}</option>
          <option value="minimal">{dictionary.minimal}</option>
        </select>
      </Field>
    </div>
  );
}
