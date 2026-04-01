"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { z } from "zod";
import { DEFAULT_CV, CvSchema, type Cv, type CvTemplateId } from "../domain/cv";
import { nanoid } from "@/src/shared/lib/nanoid";
import { getBrowserStorage } from "@/src/shared/lib/safeStorage";

const PersistedSchema = z.object({
  cv: CvSchema,
  updatedAt: z.number(),
});

type CvStore = {
  cv: Cv;
  updatedAt: number;
  hydrated: boolean;
  setHydrated: (hydrated: boolean) => void;
  setTemplateId: (templateId: CvTemplateId) => void;
  setCv: (cv: Cv) => void;
  patchBasics: (patch: Partial<Cv["basics"]>) => void;
  addExperience: () => void;
  updateExperience: (id: string, patch: Partial<Cv["experience"][number]>) => void;
  removeExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, patch: Partial<Cv["education"][number]>) => void;
  removeEducation: (id: string) => void;
  addSkill: () => void;
  updateSkill: (id: string, patch: Partial<Cv["skills"][number]>) => void;
  removeSkill: (id: string) => void;
  reset: () => void;
};

const STORAGE_KEY = "tezcv:cv:v1";

export const useCvStore = create<CvStore>()(
  persist(
    (set) => ({
      cv: DEFAULT_CV,
      updatedAt: Date.now(),
      hydrated: false,
      setHydrated: (hydrated) => set(() => ({ hydrated })),
      setTemplateId: (templateId) =>
        set((s) => ({
          cv: { ...s.cv, templateId },
          updatedAt: Date.now(),
        })),
      setCv: (cv) =>
        set(() => ({
          cv,
          updatedAt: Date.now(),
        })),
      patchBasics: (patch) =>
        set((s) => ({
          cv: { ...s.cv, basics: { ...s.cv.basics, ...patch } },
          updatedAt: Date.now(),
        })),
      addExperience: () =>
        set((s) => ({
          cv: {
            ...s.cv,
            experience: [
              ...s.cv.experience,
              {
                id: nanoid(),
                company: "",
                role: "",
                startDate: "",
                endDate: "",
                location: "",
                highlights: [],
              },
            ],
          },
          updatedAt: Date.now(),
        })),
      updateExperience: (id, patch) =>
        set((s) => ({
          cv: {
            ...s.cv,
            experience: s.cv.experience.map((x) =>
              x.id === id ? { ...x, ...patch } : x,
            ),
          },
          updatedAt: Date.now(),
        })),
      removeExperience: (id) =>
        set((s) => ({
          cv: { ...s.cv, experience: s.cv.experience.filter((x) => x.id !== id) },
          updatedAt: Date.now(),
        })),
      addEducation: () =>
        set((s) => ({
          cv: {
            ...s.cv,
            education: [
              ...s.cv.education,
              {
                id: nanoid(),
                school: "",
                degree: "",
                startDate: "",
                endDate: "",
                location: "",
              },
            ],
          },
          updatedAt: Date.now(),
        })),
      updateEducation: (id, patch) =>
        set((s) => ({
          cv: {
            ...s.cv,
            education: s.cv.education.map((x) =>
              x.id === id ? { ...x, ...patch } : x,
            ),
          },
          updatedAt: Date.now(),
        })),
      removeEducation: (id) =>
        set((s) => ({
          cv: { ...s.cv, education: s.cv.education.filter((x) => x.id !== id) },
          updatedAt: Date.now(),
        })),
      addSkill: () =>
        set((s) => ({
          cv: {
            ...s.cv,
            skills: [
              ...s.cv.skills,
              { id: nanoid(), name: "", level: "intermediate" },
            ],
          },
          updatedAt: Date.now(),
        })),
      updateSkill: (id, patch) =>
        set((s) => ({
          cv: {
            ...s.cv,
            skills: s.cv.skills.map((x) => (x.id === id ? { ...x, ...patch } : x)),
          },
          updatedAt: Date.now(),
        })),
      removeSkill: (id) =>
        set((s) => ({
          cv: { ...s.cv, skills: s.cv.skills.filter((x) => x.id !== id) },
          updatedAt: Date.now(),
        })),
      reset: () =>
        set(() => ({
          cv: DEFAULT_CV,
          updatedAt: Date.now(),
        })),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => getBrowserStorage() as unknown as Storage),
      partialize: (state) => ({
        cv: state.cv,
        updatedAt: state.updatedAt,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
      merge: (persisted, current) => {
        const parsed = PersistedSchema.safeParse(persisted);
        if (!parsed.success) return current;
        return {
          ...current,
          cv: parsed.data.cv,
          updatedAt: parsed.data.updatedAt,
        } satisfies CvStore;
      },
    },
  ),
);

