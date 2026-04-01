import { useFieldArray, useFormContext } from "react-hook-form";
import { nanoid } from "@/src/shared/lib/nanoid";
import { Button } from "@/src/shared/ui/Button";
import { Field } from "@/src/shared/ui/Field";
import { Input } from "@/src/shared/ui/Input";
import type { BuilderDictionary, CvFormValues } from "./types";

type EducationSectionProps = {
  dictionary: BuilderDictionary["education"];
};

function withOptional(label: string, optional: string) {
  return `${label} (${optional})`;
}

export function EducationSection({ dictionary }: EducationSectionProps) {
  const { control, register, formState } = useFormContext<CvFormValues>();
  const edu = useFieldArray({ control, name: "education" });

  const onAddEducation = () => {
    edu.append({
      id: nanoid(),
      school: "",
      degree: "",
      startDate: "",
      endDate: "",
      location: "",
    });
  };

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          {dictionary.sectionTitle}
        </h2>
        <Button variant="secondary" size="sm" onClick={onAddEducation}>
          {dictionary.addButton}
        </Button>
      </div>
      <div className="mt-4 space-y-4">
        {edu.fields.map((field, idx) => (
          <div key={field.id} className="rounded-md border border-zinc-200 p-4 dark:border-zinc-800">
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                {dictionary.itemLabel.replace("{index}", String(idx + 1))}
              </div>
              <Button variant="ghost" size="sm" onClick={() => edu.remove(idx)}>
                {dictionary.removeButton}
              </Button>
            </div>
            <input type="hidden" {...register(`education.${idx}.id` as const)} />
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field
                label={dictionary.schoolLabel}
                error={formState.errors.education?.[idx]?.school?.message}
              >
                <Input {...register(`education.${idx}.school` as const)} />
              </Field>
              <Field
                label={dictionary.degreeLabel}
                error={formState.errors.education?.[idx]?.degree?.message}
              >
                <Input {...register(`education.${idx}.degree` as const)} />
              </Field>
              <Field
                label={dictionary.startDateLabel}
                error={formState.errors.education?.[idx]?.startDate?.message}
              >
                <Input
                  placeholder={dictionary.startDatePlaceholder}
                  {...register(`education.${idx}.startDate` as const)}
                />
              </Field>
              <Field label={withOptional(dictionary.endDateLabel, dictionary.optional)}>
                <Input
                  placeholder={dictionary.endDatePlaceholder}
                  {...register(`education.${idx}.endDate` as const)}
                />
              </Field>
              <Field
                label={withOptional(dictionary.locationLabel, dictionary.optional)}
                className="sm:col-span-2"
              >
                <Input {...register(`education.${idx}.location` as const)} />
              </Field>
            </div>
          </div>
        ))}
        {!edu.fields.length ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{dictionary.empty}</p>
        ) : null}
      </div>
    </section>
  );
}
