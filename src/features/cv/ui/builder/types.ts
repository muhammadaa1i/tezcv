import { z } from "zod";
import { CvSchema } from "../../domain/cv";
import type { AppDictionary } from "@/src/shared/i18n/types";

export type CvFormValues = z.input<typeof CvSchema>;
export type BuilderDictionary = AppDictionary["builder"];
