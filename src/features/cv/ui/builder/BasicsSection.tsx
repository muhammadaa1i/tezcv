import { useFormContext } from "react-hook-form";
import { Field } from "@/src/shared/ui/Field";
import { Input } from "@/src/shared/ui/Input";
import { Textarea } from "@/src/shared/ui/Textarea";
import type { BuilderDictionary, CvFormValues } from "./types";

type BasicsSectionProps = {
  dictionary: BuilderDictionary["basics"];
};

function withOptional(label: string, optional: string) {
  return `${label} (${optional})`;
}

export function BasicsSection({ dictionary }: BasicsSectionProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<CvFormValues>();

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        {dictionary.sectionTitle}
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label={dictionary.firstNameLabel} error={errors.basics?.firstName?.message}>
          <Input placeholder={dictionary.firstNamePlaceholder} {...register("basics.firstName")} />
        </Field>
        <Field label={dictionary.lastNameLabel} error={errors.basics?.lastName?.message}>
          <Input placeholder={dictionary.lastNamePlaceholder} {...register("basics.lastName")} />
        </Field>
        <Field label={dictionary.emailLabel} error={errors.basics?.email?.message}>
          <Input
            placeholder={dictionary.emailPlaceholder}
            type="email"
            {...register("basics.email")}
          />
        </Field>
        <Field label={dictionary.phoneLabel} error={errors.basics?.phone?.message}>
          <Input placeholder={dictionary.phonePlaceholder} {...register("basics.phone")} />
        </Field>
        <Field
          label={dictionary.titleLabel}
          error={errors.basics?.title?.message}
          className="sm:col-span-2"
        >
          <Input placeholder={dictionary.titlePlaceholder} {...register("basics.title")} />
        </Field>
        <Field
          label={withOptional(dictionary.locationLabel, dictionary.optional)}
          className="sm:col-span-2"
        >
          <Input placeholder={dictionary.locationPlaceholder} {...register("basics.location")} />
        </Field>
        <Field
          label={withOptional(dictionary.summaryLabel, dictionary.optional)}
          className="sm:col-span-2"
        >
          <Textarea placeholder={dictionary.summaryPlaceholder} {...register("basics.summary")} />
        </Field>
      </div>
    </section>
  );
}
