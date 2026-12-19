import { education } from "./data";

// Timeline: date on the left, a line with dots in the middle, details on the right.
export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-line py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="mb-8 flex items-baseline gap-4">
          <h2 id="education-title" className="text-3xl font-medium tracking-tight md:text-4xl">
            Education
          </h2>
        </div>

        <ol>
          {education.map((e, i) => {
            const last = i === education.length - 1;
            return (
              <li
                key={e.level}
                className="grid grid-cols-[1.5rem_1fr] gap-x-4 md:grid-cols-[12rem_1.5rem_1fr] md:items-baseline md:gap-x-6"
              >
                {/* Same lilac date as Experience */}
                <p className="col-start-2 md:col-start-1">
                  <span className="inline-block rounded-md bg-lilac px-2 py-0.5 font-mono text-sm text-ink">
                    {e.period}
                  </span>
                </p>

                {/* Rail: dot + line down to the next item */}
                <div className="relative col-start-1 row-span-2 row-start-1 flex h-full justify-center self-stretch md:col-start-2">
                  <span
                    aria-hidden
                    className={`relative z-10 mt-2 h-3 w-3 rounded-full border-2 ${
                      e.current ? "border-accent bg-accent" : "border-ink bg-paper"
                    }`}
                  />
                  {!last && <span aria-hidden className="absolute bottom-0 top-6 w-px bg-line" />}
                </div>

                <div className={`col-start-2 mt-3 max-w-4xl md:col-start-3 md:row-start-1 md:mt-0 ${last ? "" : "pb-12"}`}>
                  <h3 className="text-xl font-medium leading-snug tracking-tight md:text-2xl">{e.title}</h3>
                  <p className="mt-1 text-muted">{e.school}</p>
                  {e.details && <p className="mt-3 leading-relaxed text-body">{e.details}</p>}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
