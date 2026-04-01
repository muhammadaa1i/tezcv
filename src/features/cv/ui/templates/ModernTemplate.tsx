import type { Cv } from "../../domain/cv";
import type { AppDictionary } from "@/src/shared/i18n/types";

export function ModernTemplate({
  cv,
  dictionary,
}: {
  cv: Cv;
  dictionary: AppDictionary;
}) {
  const fullName = `${cv.basics.firstName} ${cv.basics.lastName}`.trim();
  const t = dictionary.templates;

  return (
    <div className="bg-white text-zinc-900">
      <header className="rounded-lg bg-zinc-900 px-6 py-5 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-semibold tracking-tight">
              {fullName || t.fullNamePlaceholder}
            </h1>
            <p className="mt-1 text-sm text-zinc-200">
              {cv.basics.title || t.titlePlaceholder}
            </p>
            {cv.basics.summary ? (
              <p className="mt-3 text-sm leading-6 text-zinc-100">
                {cv.basics.summary}
              </p>
            ) : null}
          </div>
          <div className="text-left text-xs text-zinc-200 sm:shrink-0 sm:text-right">
            <div>{cv.basics.email}</div>
            <div>{cv.basics.phone}</div>
            {cv.basics.location ? <div>{cv.basics.location}</div> : null}
            {cv.basics.website ? <div>{cv.basics.website}</div> : null}
          </div>
        </div>
      </header>

      <main className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
        <aside className="md:col-span-4">
          <section className="rounded-lg border border-zinc-200 p-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
              {t.skillsTitle}
            </h2>
            <div className="mt-3 space-y-2">
              {cv.skills.length ? (
                cv.skills
                  .filter((s) => s.name.trim().length)
                  .map((s) => (
                    <div key={s.id} className="flex items-center justify-between gap-3">
                      <span className="text-sm">{s.name}</span>
                      <span className="text-xs text-zinc-600">{levelLabel(s.level, t)}</span>
                    </div>
                  ))
              ) : (
                <p className="text-sm text-zinc-600">{t.emptySkills}</p>
              )}
            </div>
          </section>

          <section className="mt-4 rounded-lg border border-zinc-200 p-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
              {t.educationTitle}
            </h2>
            <div className="mt-3 flex flex-col gap-3">
              {cv.education.length ? (
                cv.education.map((e) => (
                  <article key={e.id}>
                    <div className="font-medium">{e.school || t.schoolPlaceholder}</div>
                    <div className="text-sm text-zinc-600">{e.degree || t.degreePlaceholder}</div>
                    <div className="text-xs text-zinc-600">
                      {e.startDate}
                      {e.endDate ? ` — ${e.endDate}` : ""}
                    </div>
                  </article>
                ))
              ) : (
                <p className="text-sm text-zinc-600">{t.emptyEducation}</p>
              )}
            </div>
          </section>
        </aside>

        <section className="md:col-span-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-900">
            {t.experienceTitle}
          </h2>
          <div className="mt-3 flex flex-col gap-4">
            {cv.experience.length ? (
              cv.experience.map((x) => (
                <article key={x.id} className="rounded-lg border border-zinc-200 p-4">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <div className="font-medium">{x.role || t.rolePlaceholder}</div>
                      <div className="text-sm text-zinc-600">
                        {x.company || t.companyPlaceholder}
                        {x.location ? ` • ${x.location}` : ""}
                      </div>
                    </div>
                    <div className="shrink-0 text-xs text-zinc-600">
                      {x.startDate}
                      {x.endDate ? ` — ${x.endDate}` : ""}
                    </div>
                  </div>
                  {x.highlights?.length ? (
                    <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-zinc-700">
                      {x.highlights.filter(Boolean).map((h, idx) => (
                        <li key={`${x.id}-${idx}`}>{h}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))
            ) : (
              <p className="text-sm text-zinc-600">{t.emptyExperience}</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function levelLabel(
  level: "beginner" | "intermediate" | "advanced",
  t: AppDictionary["templates"],
) {
  if (level === "beginner") return t.levelBeginner;
  if (level === "advanced") return t.levelAdvanced;
  return t.levelIntermediate;
}

