import { education } from "./data";

// Timeline: date on the left, a line with dots in the middle, details on the right.
export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="mb-10 flex items-baseline gap-4">
          <h2 id="education-title" className="text-3xl font-medium tracking-tight md:text-4xl">
            Education
          </h2>
          <span className="font-mono text-xs text-muted">Diploma + degree</span>
        </div>

        <ol>
          {education.map((e, i) => {
            const last = i === education.length - 1;
            return (
              <li key={e.level} className="grid grid-cols-[1.5rem_1fr] gap-x-4 md:grid-cols-[9rem_1.5rem_1fr] md:gap-x-6">
                <p className="col-start-2 font-mono text-xs text-muted md:col-start-1 md:pt-0.5">{e.period}</p>

                {/* Rail: dot + line down to the next item */}
                <div className="relative col-start-1 row-span-2 row-start-1 flex justify-center md:col-start-2">
                  <span
                    aria-hidden
                    className={`relative z-10 mt-0.5 h-3.5 w-3.5 rounded-full border-2 ${
                      e.current ? "border-accent bg-accent" : "border-ink bg-paper"
                    }`}
                  />
                  {!last && <span aria-hidden className="absolute bottom-0 top-5 w-px bg-[#cfcfca]" />}
                </div>

                <div className={`col-start-2 mt-3 md:col-start-3 md:row-start-1 md:mt-0 ${last ? "" : "pb-12"}`}>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-accent">{e.level}</span>
                    {e.current && (
                      <span className="rounded-full bg-lilac px-2.5 py-0.5 font-mono text-[10px] text-ink">
                        Studying now
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-3xl font-medium leading-tight tracking-tight">{e.title}</h3>
                  <p className="mt-2 text-[15px] text-body">{e.school}</p>
                  <p className="mt-1 text-sm text-muted">{e.details}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
