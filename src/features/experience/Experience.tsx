import { achievements, experience, type ExperienceKind } from "./data";

// Badge colour for each kind of work.
const badge: Record<ExperienceKind, string> = {
  Tech: "bg-accent text-paper",
  Design: "bg-lilac text-ink",
  Marketing: "bg-ink text-paper",
};

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="mb-8 flex items-baseline gap-4">
          <h2 id="experience-title" className="text-3xl font-medium tracking-tight md:text-4xl">
            Experience
          </h2>
        </div>

        <ol className="border-t border-line">
          {experience.map((item) => (
            <li
              key={`${item.period}-${item.role}`}
              className="grid gap-4 border-b border-line py-8 md:grid-cols-[10rem_1fr] md:gap-8 md:py-10"
            >
              <div className="flex items-center gap-3 md:block">
                <p className="font-mono text-xs text-muted">{item.period}</p>
                <span
                  className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.04em] md:mt-2 ${badge[item.kind]}`}
                >
                  {item.kind}
                </span>
              </div>
              <div className="max-w-2xl">
                <h3 className="text-3xl font-medium leading-tight tracking-tight md:text-4xl">{item.role}</h3>
                <p className="mt-2 font-mono text-xs text-muted">{item.org}</p>
                <ul className="mt-5 space-y-2 text-body">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className="text-muted">—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-lilac px-2.5 py-0.5 font-mono text-[11px] text-ink">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-2xl font-medium tracking-tight">Achievements</h3>
          <p className="font-mono text-xs text-muted">Awards · Certificates · Contests</p>
        </div>
        <ul className="mt-6 border-b border-line">
          {achievements.map((a) => (
            <li
              key={a.title}
              className="grid gap-1 border-t border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6"
            >
              <p className="font-mono text-xs text-muted sm:pt-1">{a.meta}</p>
              <div>
                <h4 className="text-lg font-medium">
                  {a.link ? (
                    <a href={a.link} target="_blank" rel="noreferrer" className="hover:text-accent">
                      {a.title} ↗
                    </a>
                  ) : (
                    a.title
                  )}
                </h4>
                <p className="text-sm text-body">{a.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
