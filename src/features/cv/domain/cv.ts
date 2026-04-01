import { z } from "zod";
import type { AppDictionary } from "@/src/shared/i18n/types";

export type CvValidationMessages = AppDictionary["builder"]["validation"];

const defaultValidationMessages: CvValidationMessages = {
  firstNameRequired: "Ism majburiy",
  lastNameRequired: "Familiya majburiy",
  emailInvalid: "Email noto'g'ri",
  phoneInvalid: "Telefon raqami noto'g'ri",
  titleRequired: "Lavozim/yo'nalish majburiy",
  companyRequired: "Kompaniya nomi majburiy",
  roleRequired: "Lavozim majburiy",
  experienceStartDateRequired: "Boshlanish sanasi majburiy",
  schoolRequired: "Ta'lim muassasasi majburiy",
  degreeRequired: "Daraja/yo'nalish majburiy",
  educationStartDateRequired: "Boshlanish sanasi majburiy",
  skillNameRequired: "Skill nomi majburiy",
};

export const CvTemplateIdSchema = z.enum(["classic", "modern", "minimal"]);

export function createCvSchema(
  messages: CvValidationMessages = defaultValidationMessages,
) {
  const CvBasicsSchema = z.object({
    firstName: z.string().trim().min(1, messages.firstNameRequired),
    lastName: z.string().trim().min(1, messages.lastNameRequired),
    email: z.string().trim().email(messages.emailInvalid),
    phone: z.string().trim().min(7, messages.phoneInvalid),
    title: z.string().trim().min(1, messages.titleRequired),
    summary: z.string().trim().max(800).optional().default(""),
    location: z.string().trim().max(120).optional().default(""),
    website: z.string().trim().max(200).optional().default(""),
    github: z.string().trim().max(200).optional().default(""),
    linkedin: z.string().trim().max(200).optional().default(""),
  });

  const CvExperienceSchema = z.object({
    id: z.string().min(1),
    company: z.string().trim().min(1, messages.companyRequired),
    role: z.string().trim().min(1, messages.roleRequired),
    startDate: z.string().trim().min(1, messages.experienceStartDateRequired),
    endDate: z.string().trim().optional().default(""),
    location: z.string().trim().optional().default(""),
    highlights: z.array(z.string().trim().min(1)).max(8).default([]),
  });

  const CvEducationSchema = z.object({
    id: z.string().min(1),
    school: z.string().trim().min(1, messages.schoolRequired),
    degree: z.string().trim().min(1, messages.degreeRequired),
    startDate: z.string().trim().min(1, messages.educationStartDateRequired),
    endDate: z.string().trim().optional().default(""),
    location: z.string().trim().optional().default(""),
  });

  const CvSkillSchema = z.object({
    id: z.string().min(1),
    name: z.string().trim().min(1, messages.skillNameRequired),
    level: z.enum(["beginner", "intermediate", "advanced"]).default("intermediate"),
  });

  return z.object({
    templateId: CvTemplateIdSchema.default("classic"),
    basics: CvBasicsSchema,
    experience: z.array(CvExperienceSchema).max(20).default([]),
    education: z.array(CvEducationSchema).max(20).default([]),
    skills: z.array(CvSkillSchema).max(40).default([]),
  });
}
export const CvSchema = createCvSchema();

export type Cv = z.infer<typeof CvSchema>;
export type CvTemplateId = z.infer<typeof CvTemplateIdSchema>;
export type CvBasics = Cv["basics"];
export type CvExperience = Cv["experience"][number];
export type CvEducation = Cv["education"][number];
export type CvSkill = Cv["skills"][number];

export const DEFAULT_CV: Cv = {
  templateId: "classic",
  basics: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    title: "",
    summary: "",
    location: "",
    website: "",
    github: "",
    linkedin: "",
  },
  experience: [],
  education: [],
  skills: [],
};

