import type { Cv } from "../../domain/cv";
import type { AppDictionary } from "@/src/shared/i18n/types";

export function MinimalTemplate({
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
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">
          {fullName || t.fullNamePlaceholder}
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          {cv.basics.title || t.titlePlaceholder}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600">
          <span>{cv.basics.email}</span>
          <span>{cv.basics.phone}</span>
          {cv.basics.location ? <span>{cv.basics.location}</span> : null}
          {cv.basics.website ? <span>{cv.basics.website}</span> : null}
        </div>
        {cv.basics.summary ? (
          <p className="mt-4 text-sm leading-6 text-zinc-700">{cv.basics.summary}</p>
        ) : null}
      </header>

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
        <section className="md:col-span-7">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-900">
            {t.experienceTitle}
          </h2>
          <div className="mt-3 flex flex-col gap-5">
            {cv.experience.length ? (
              cv.experience.map((x) => (
                <article key={x.id}>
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
                    <div className="mt-2 space-y-1 text-sm leading-6 text-zinc-700">
                      {x.highlights.filter(Boolean).map((h, idx) => (
                        <div key={`${x.id}-${idx}`}>- {h}</div>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))
            ) : (
              <p className="text-sm text-zinc-600">{t.emptyExperience}</p>
            )}
          </div>
        </section>

        <aside className="md:col-span-5">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-900">
            {t.educationTitle}
          </h2>
          <div className="mt-3 flex flex-col gap-4">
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

          <h2 className="mt-7 text-xs font-semibold uppercase tracking-wide text-zinc-900">
            {t.skillsTitle}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {cv.skills.length ? (
              cv.skills
                .filter((s) => s.name.trim().length)
                .map((s) => (
                  <span
                    key={s.id}
                    className="rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-800"
                  >
                    {s.name}
                  </span>
                ))
            ) : (
              <p className="text-sm text-zinc-600">{t.emptySkills}</p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

