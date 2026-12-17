import { existsSync } from "node:fs";
import path from "node:path";
import { ImageSlot } from "@/components/ImageSlot";
import { Label } from "@/components/Label";
import { profile } from "@/config/profile";

const hasCv = existsSync(path.join(process.cwd(), "public", profile.cvUrl));

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-14 md:px-10 md:pt-20">
      <div className="grid gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
        <div className="md:pt-8">
          <h1 className="mt-5 text-[2.6rem] font-medium leading-[1.05] tracking-tight md:text-6xl">
            {profile.headline.map((line, i) => (
              <span key={line} className="rise block" style={{ ["--i" as string]: i + 1 }}>
                {line}
              </span>
            ))}
          </h1>
          <p className="rise mt-6 max-w-lg text-lg text-body" style={{ ["--i" as string]: 3 }}>
            {profile.intro}
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3 text-sm font-medium" style={{ ["--i" as string]: 4 }}>
            <a href="#projects" className="rounded-full bg-accent px-5 py-2.5 text-paper hover:bg-ink">
              See my projects ↓
            </a>
            {hasCv && (
              <a href={profile.cvUrl} download className="rounded-full border border-ink px-5 py-2.5 hover:border-accent hover:text-accent">
                Download CV
              </a>
            )}
          </div>
        </div>

        <ImageSlot
          src={profile.heroImage}
          alt={`${profile.name}`}
          hint="Photo or project still"
          priority
          className="rise aspect-[4/5] w-full max-w-md justify-self-center !bg-lilac md:justify-self-end [--i:2]"
        />
      </div>
    </section>
  );
}
