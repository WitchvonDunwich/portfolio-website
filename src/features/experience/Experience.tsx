import Link from "next/link";
import { achievements, experience } from "./data";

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
              className="grid gap-4 border-b border-line py-8 md:grid-cols-[12rem_1fr] md:items-baseline md:gap-8 md:py-10"
            >
              <div>
                <p className="inline-block rounded-md bg-lilac px-2 py-0.5 font-mono text-sm text-ink">
                  {item.period}
                </p>
              </div>
              <div className="max-w-4xl">
                <h3 className="text-xl font-medium leading-snug tracking-tight md:text-2xl">{item.role}</h3>
                <p className="mt-1 text-muted">{item.org}</p>
                <ul className="mt-4 space-y-2 leading-relaxed text-body">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className="text-muted">—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}

// Achievements: its own section, so it has a full-width line on top and a navbar link.
export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <h2 id="achievements-title" className="mb-8 text-3xl font-medium tracking-tight md:text-4xl">
          Achievements
        </h2>
        <ol className="border-t border-line">
          {achievements.map((a) => (
            <li
              key={a.title}
              className="grid gap-4 border-b border-line py-8 md:grid-cols-[10rem_1fr] md:gap-8"
            >
              <div className="flex items-center gap-3 md:block">
                <p className="font-mono text-xs text-muted">{a.date}</p>
              </div>
              <div className="max-w-4xl">
                <h3 className="text-xl font-medium leading-snug tracking-tight">
                  {a.link?.startsWith("/") ? (
                    <Link href={a.link} className="underline decoration-line underline-offset-4 hover:text-accent">
                      {a.title}
                    </Link>
                  ) : a.link ? (
                    <a href={a.link} target="_blank" rel="noreferrer" className="hover:text-accent">
                      {a.title} ↗
                    </a>
                  ) : (
                    a.title
                  )}
                </h3>
                <p className="mt-1 text-muted">{a.from}</p>
                <p className="mt-3 leading-relaxed text-body">{a.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
