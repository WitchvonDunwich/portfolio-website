import { ImageSlot } from "@/components/ImageSlot";
import { Label } from "@/components/Label";
import { profile } from "@/config/profile";

// Wraps the chosen words in a lilac highlight. Other text stays plain.
function Highlight({ text, words }: { text: string; words: string }) {
  const start = words ? text.indexOf(words) : -1;
  if (start === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, start)}
      <mark className="highlight">{words}</mark>
      {text.slice(start + words.length)}
    </>
  );
}

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-10 md:pb-20 md:pt-20">
      <div className="grid gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16">
        <div>
          <Label className="rise">{profile.label}</Label>
          <h1 className="mt-5 text-[2.6rem] font-medium leading-[1.05] tracking-tight md:text-6xl">
            {profile.headline.map((line, i) => (
              <span key={line} className="rise block" style={{ ["--i" as string]: i + 1 }}>
                <Highlight text={line} words={profile.headlineHighlight} />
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
            <a href={profile.cvUrl} download className="rounded-full border border-ink px-5 py-2.5 hover:border-accent hover:text-accent">
              Download Resume
            </a>
          </div>
        </div>

        {/* Desktop: the photo is as tall as the text column, so its top lines up with the label
            and its bottom lines up with the buttons. */}
        <div className="flex justify-center md:justify-end">
          <ImageSlot
            src={profile.heroImage}
            alt={`${profile.name}`}
            hint="Photo or project still"
            priority
            className="rise aspect-[4/5] w-full max-w-sm !bg-lilac md:h-full md:w-auto md:max-w-none [--i:2]"
          />
        </div>
      </div>
    </section>
  );
}
