import { ImageSlot } from "@/components/ImageSlot";
import { Label } from "@/components/Label";
import { Section } from "@/components/Section";
import { profile } from "@/config/profile";
import { aboutLead, aboutStory, quickFacts, skillGroups } from "./data";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-16">
        {/* Left: portrait */}
        <div className="max-w-xs md:max-w-none">
          <ImageSlot
            src={profile.portrait}
            alt={`Portrait of ${profile.name}`}
            hint="Portrait"
            sizes="(min-width: 768px) 288px, 100vw"
            className="aspect-[4/5] !bg-lilac"
          />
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
