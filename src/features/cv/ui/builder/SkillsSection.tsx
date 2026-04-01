import { useFieldArray, useFormContext } from "react-hook-form";
import { nanoid } from "@/src/shared/lib/nanoid";
import { Button } from "@/src/shared/ui/Button";
import { Field } from "@/src/shared/ui/Field";
import { Input } from "@/src/shared/ui/Input";
import type { BuilderDictionary, CvFormValues } from "./types";

type SkillsSectionProps = {
  dictionary: BuilderDictionary["skills"];
};

export function SkillsSection({ dictionary }: SkillsSectionProps) {
  const { control, register, formState } = useFormContext<CvFormValues>();
  const skills = useFieldArray({ control, name: "skills" });

  const onAddSkill = () => {
    skills.append({
      id: nanoid(),
      name: "",
      level: "intermediate",
    });
  };

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          {dictionary.sectionTitle}
        </h2>
        <Button variant="secondary" size="sm" onClick={onAddSkill}>
          {dictionary.addButton}
        </Button>
      </div>
      <div className="mt-4 space-y-3">
        {skills.fields.map((field, idx) => (
          <div key={field.id} className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <input type="hidden" {...register(`skills.${idx}.id` as const)} />
            <div className="flex-1">
              <Field
                label={dictionary.itemLabel.replace("{index}", String(idx + 1))}
                error={formState.errors.skills?.[idx]?.name?.message}
              >
                <Input {...register(`skills.${idx}.name` as const)} />
              </Field>
            </div>
            <div className="w-full sm:w-40">
              <Field label={dictionary.levelLabel}>
                <select
                  className="h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
                  {...register(`skills.${idx}.level` as const)}
                >
                  <option value="beginner">{dictionary.beginner}</option>
                  <option value="intermediate">{dictionary.intermediate}</option>
                  <option value="advanced">{dictionary.advanced}</option>
                </select>
              </Field>
            </div>
            <div className="sm:pt-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => skills.remove(idx)}
                className="w-full sm:w-auto"
              >
                {dictionary.removeButton}
              </Button>
            </div>
          </div>
        ))}
        {!skills.fields.length ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{dictionary.empty}</p>
        ) : null}
      </div>
    </section>
  );
}
