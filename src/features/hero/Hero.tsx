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
        {/* Phones: the headline lines and the photo share one column, so the photo can sit
            between "Hi, I'm Kimberly." and the rest. The h1 uses display: contents there. */}
        <div className="flex flex-col md:block">
          {/* Label: above the headline on desktop, below it on phones */}
          <Label className="rise hidden md:block">{profile.label}</Label>
          <h1 className="contents text-[2.6rem] md:mt-5 md:block font-medium leading-[1.05] tracking-tight md:text-6xl">
            {profile.headline.map((line, i) => (
              <span key={line} className={`rise block ${i === 0 ? "max-md:order-1" : "max-md:order-3"}`} style={{ ["--i" as string]: i + 1 }}>
                <Highlight text={line} words={profile.headlineHighlight} />
              </span>
            ))}
          </h1>
          {/* Phones: the photo, right after the first headline line */}
          <ImageSlot
            src={profile.heroImage}
            alt={`${profile.name}`}
            hint="Photo or project still"
            priority
            className="rise my-6 aspect-[4/5] w-full max-w-sm !bg-lilac max-md:order-2 md:hidden [--i:2]"
          />
          <Label className="rise mt-5 block max-md:order-4 md:hidden">{profile.label}</Label>
          <p className="rise mt-6 max-w-lg text-lg text-body max-md:order-5" style={{ ["--i" as string]: 3 }}>
            {profile.intro}
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3 text-sm font-medium max-md:order-6" style={{ ["--i" as string]: 4 }}>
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
        <div className="hidden md:flex md:justify-end">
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
