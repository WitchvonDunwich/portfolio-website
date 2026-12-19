import { Label } from "@/components/Label";
import { Section } from "@/components/Section";
import { aboutLead, aboutPhotos, aboutStory, quickFacts, skillGroups } from "./data";
import { PhotoStack } from "./PhotoStack";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 overflow-x-clip md:grid-cols-[minmax(0,18rem)_1fr] md:gap-16 md:overflow-visible">
        {/* Left: portrait */}
        <div className="relative isolate max-w-xs md:max-w-none">
          {/* Lilac splash behind the portrait */}
          <svg
            aria-hidden
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -left-5 -top-6 -z-10 w-[120%] text-lilac md:-left-24 md:-top-9 md:w-[150%]"
          >
            <path
              fill="currentColor"
              d="M101 14c22-3 47 4 61 21 12 15 9 34 18 50 9 17 15 37 6 54-10 19-33 25-52 33-18 8-34 22-54 20-21-2-38-18-48-36-9-16-7-35-11-53-4-17-12-35-5-51 8-18 29-26 47-32 13-4 25-5 38-6z"
            />
            <circle cx="183" cy="28" r="7" fill="currentColor" />
            <circle cx="170" cy="12" r="3.5" fill="currentColor" />
            <circle cx="14" cy="178" r="5" fill="currentColor" />
          </svg>
          <PhotoStack photos={aboutPhotos} />
        </div>

        {/* Right: story, facts and skills */}
        <div className="max-w-2xl">
          <p className="text-2xl font-medium leading-snug tracking-tight md:text-3xl">{aboutLead}</p>

          <div className="mt-6 space-y-4 text-lg leading-relaxed text-body">
            {aboutStory.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <dl className="mt-10 grid gap-4 border-y border-line py-5 sm:grid-cols-3">
            {quickFacts.map((f) => (
              <div key={f.label}>
                <dt>
                  <Label>{f.label}</Label>
                </dt>
                <dd className="mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {skillGroups.map((g, i) => (
              <div key={g.title}>
                <Label className={i === 0 ? "!text-accent" : ""}>{g.title}</Label>
                <ul className="mt-2 space-y-1">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
