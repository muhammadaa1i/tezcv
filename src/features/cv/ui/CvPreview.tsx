"use client";

import * as React from "react";
import type { Cv, CvTemplateId } from "../domain/cv";
import { ClassicTemplate } from "./templates/ClassicTemplate";
import { ModernTemplate } from "./templates/ModernTemplate";
import { MinimalTemplate } from "./templates/MinimalTemplate";
import type { AppDictionary } from "@/src/shared/i18n/types";

export const PREVIEW_ROOT_ID = "tezcv-preview-root";

export function CvPreview({
  cv,
  dictionary,
  className,
  forPrint = false,
}: {
  cv: Cv;
  dictionary: AppDictionary;
  className?: string;
  /** Print/PDF: only content height — no forced A4 min-height (avoids empty 2nd page). */
  forPrint?: boolean;
}) {
  return (
    <div className={className}>
      <div
        id={PREVIEW_ROOT_ID}
        className={
          forPrint
            ? "bg-white p-8 print:shadow-none print:ring-0"
            : "w-full bg-white p-4 shadow-sm ring-1 ring-zinc-200 sm:p-6 lg:w-[210mm] lg:p-8"
        }
        style={{
          width: forPrint ? "100%" : undefined,
          minHeight: forPrint ? undefined : undefined,
        }}
      >
        <TemplateSwitch templateId={cv.templateId} cv={cv} dictionary={dictionary} />
      </div>
    </div>
  );
}

function TemplateSwitch({
  templateId,
  cv,
  dictionary,
}: {
  templateId: CvTemplateId;
  cv: Cv;
  dictionary: AppDictionary;
}) {
  if (templateId === "modern") return <ModernTemplate cv={cv} dictionary={dictionary} />;
  if (templateId === "minimal") return <MinimalTemplate cv={cv} dictionary={dictionary} />;
  return <ClassicTemplate cv={cv} dictionary={dictionary} />;
}

