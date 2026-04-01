import { useFieldArray, useFormContext } from "react-hook-form";
import { nanoid } from "@/src/shared/lib/nanoid";
import { Button } from "@/src/shared/ui/Button";
import { Field } from "@/src/shared/ui/Field";
import { Input } from "@/src/shared/ui/Input";
import { Textarea } from "@/src/shared/ui/Textarea";
import type { BuilderDictionary, CvFormValues } from "./types";

type ExperienceSectionProps = {
  dictionary: BuilderDictionary["experience"];
};

function withOptional(label: string, optional: string) {
  return `${label} (${optional})`;
}

export function ExperienceSection({ dictionary }: ExperienceSectionProps) {
  const { control, register, watch, setValue, formState } = useFormContext<CvFormValues>();
  const exp = useFieldArray({ control, name: "experience" });

  const onAddExperience = () => {
    exp.append({
      id: nanoid(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      location: "",
      highlights: [],
    });
  };

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          {dictionary.sectionTitle}
        </h2>
        <Button variant="secondary" size="sm" onClick={onAddExperience}>
          {dictionary.addButton}
        </Button>
      </div>
      <div className="mt-4 space-y-4">
        {exp.fields.map((field, idx) => (
          <div key={field.id} className="rounded-md border border-zinc-200 p-4 dark:border-zinc-800">
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                {dictionary.itemLabel.replace("{index}", String(idx + 1))}
              </div>
              <Button variant="ghost" size="sm" onClick={() => exp.remove(idx)}>
                {dictionary.removeButton}
              </Button>
            </div>
            <input type="hidden" {...register(`experience.${idx}.id` as const)} />
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field
                label={dictionary.companyLabel}
                error={formState.errors.experience?.[idx]?.company?.message}
              >
                <Input {...register(`experience.${idx}.company` as const)} />
              </Field>
              <Field label={dictionary.roleLabel} error={formState.errors.experience?.[idx]?.role?.message}>
                <Input {...register(`experience.${idx}.role` as const)} />
              </Field>
              <Field
                label={dictionary.startDateLabel}
                error={formState.errors.experience?.[idx]?.startDate?.message}
              >
                <Input
                  placeholder={dictionary.startDatePlaceholder}
                  {...register(`experience.${idx}.startDate` as const)}
                />
              </Field>
              <Field label={withOptional(dictionary.endDateLabel, dictionary.optional)}>
                <Input
                  placeholder={dictionary.endDatePlaceholder}
                  {...register(`experience.${idx}.endDate` as const)}
                />
              </Field>
              <Field
                label={withOptional(dictionary.locationLabel, dictionary.optional)}
                className="sm:col-span-2"
              >
                <Input {...register(`experience.${idx}.location` as const)} />
              </Field>
              <Field label={dictionary.highlightsLabel} className="sm:col-span-2">
                <Textarea
                  placeholder={dictionary.highlightsPlaceholder}
                  value={(watch(`experience.${idx}.highlights` as const) ?? []).join("\n")}
                  onChange={(event) => {
                    const lines = event.currentTarget.value
                      .split("\n")
                      .map((line) => line.replace(/^\s*-\s*/, "").trim())
                      .filter(Boolean);

                    setValue(`experience.${idx}.highlights` as const, lines, {
                      shouldDirty: true,
                      shouldTouch: true,
                      shouldValidate: true,
                    });
                  }}
                />
              </Field>
            </div>
          </div>
        ))}
        {!exp.fields.length ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{dictionary.empty}</p>
        ) : null}
      </div>
    </section>
  );
}
