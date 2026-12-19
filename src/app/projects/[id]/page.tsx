import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageSlot } from "@/components/ImageSlot";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/features/contact/Footer";
import { projects } from "@/features/projects/data";
import type { CaseStudyBlock, InsidePage } from "@/types";

type Props = { params: Promise<{ id: string }> };

// A titled list of blocks: label on the left, title and text, then images.
// Puts phone (or pair) blocks that come one after another into one group, so they can sit two per row.
function groupBlocks(blocks: CaseStudyBlock[]): (CaseStudyBlock | CaseStudyBlock[])[] {
  const out: (CaseStudyBlock | CaseStudyBlock[])[] = [];
  const kind = (b: CaseStudyBlock) => (b.phone ? "phone" : b.pair ? "pair" : null);
  for (const block of blocks) {
    const last = out[out.length - 1];
    const k = kind(block);
    if (k && Array.isArray(last) && kind(last[0]) === k) last.push(block);
    else out.push(k ? [block] : block);
  }
  return out;
}

function Blocks({ id, title, blocks, pages, lilac = false }: { id: string; title: string; blocks: CaseStudyBlock[]; pages?: InsidePage[]; lilac?: boolean }) {
  // lilac: a full-width lilac band behind the section
  const band = lilac
    ? "relative isolate py-20 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-lilac md:py-28"
    : "";
  // One block: label, title and text, then its image(s)
  const single = (block: CaseStudyBlock) => (
      <article key={block.title} className={block.divider ? "border-t border-line pt-10" : undefined}>
        <div className={block.label ? "grid gap-3 md:grid-cols-[12rem_1fr] md:gap-8" : undefined}>
          {block.label && <span className="font-mono text-xs text-muted md:pt-2">{block.label}</span>}
          <div className="max-w-4xl">
            <h3 className="text-2xl font-medium tracking-tight">{block.title}</h3>
            <p className="mt-2 text-lg leading-relaxed text-body">{block.text}</p>
            {block.compact && block.images[0] && (
              <figure className={`mt-8 ${block.compactWidth ?? "max-w-md"}`}>
                <ImageSlot src={block.images[0].src} alt={block.images[0].alt} sizes="672px" className={`${block.aspect ?? "aspect-[1.93]"} rounded-xl`} />
                {block.caption && <figcaption className="mt-3 font-mono text-xs text-muted">{block.caption}</figcaption>}
              </figure>
            )}
          </div>
        </div>
        {!block.compact && !block.textOnly && (
        <figure className="mt-8">
          {block.scroll ? (
            <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:px-0">
              {block.images.map((img) => (
                <ImageSlot
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  sizes="288px"
                  className={`${block.aspect ?? "aspect-[1/2]"} w-60 shrink-0 snap-start rounded-2xl md:w-72`}
                />
              ))}
            </div>
          ) : block.images.length === 0 ? (
            <ImageSlot src={null} alt="" hint="Image" className={`aspect-[16/9] rounded-xl ${lilac ? "!bg-paper" : "!bg-lilac"}`} />
          ) : (
            <div className={`grid gap-4 ${block.images.length > 1 ? "md:grid-cols-2" : ""} ${block.columns === 3 ? "lg:grid-cols-3" : ""}`}>
              {block.images.map((img) => (
                <ImageSlot
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  sizes={block.images.length > 1 ? (block.columns === 3 ? "(min-width: 1024px) 352px, (min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 528px, 100vw") : "(min-width: 1152px) 1072px, 100vw"}
                  className={`${block.aspect ?? "aspect-[1.93]"} rounded-xl`}
                />
              ))}
            </div>
          )}
          {block.caption && <figcaption className="mt-3 font-mono text-xs text-muted">{block.caption}</figcaption>}
        </figure>
        )}
      </article>
  );
  return (
    <section aria-labelledby={`${id}-title`} className={`mt-20 md:mt-28 ${band}`}>
      <h2 id={`${id}-title`} className="text-3xl font-medium tracking-tight md:text-4xl">
        {title}
      </h2>
      <div className="mt-10 space-y-20 md:space-y-28">
        {pages?.map((page) => (
          // One page: its name and a paragraph, then its screens two per row
          <article key={page.name} className="border-t border-line pt-10 first:border-t-0 first:pt-0">
            <div className="max-w-4xl">
              <h3 className="text-2xl font-medium tracking-tight">
                <span className="rounded-md bg-lilac px-2 py-0.5 [box-decoration-break:clone]">{page.name}</span>
              </h3>
              <p className="mt-2 text-lg leading-relaxed text-body">{page.text}</p>
            </div>
            <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2">
              {page.shots.map((shot) => (
                <figure key={shot.src}>
                  <ImageSlot src={shot.src} alt={shot.alt} sizes="(min-width: 768px) 560px, 100vw" className={`${page.aspect ?? "aspect-[1440/900]"} w-full rounded-xl`} />
                  <figcaption className="mt-4">
                    <span className="block font-medium">{shot.title}</span>
                    <span className="mt-1 block leading-relaxed text-body">{shot.text}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
        {groupBlocks(blocks).map((group) => Array.isArray(group) ? (
          // Phone or pair features: two per row, text on top and images below
          <div key={group[0].title} className="grid gap-x-12 gap-y-16 md:grid-cols-2">
            {group.map((block) => (
              <article key={block.title} className="flex flex-col">
                <h3 className="text-2xl font-medium tracking-tight">{block.title}</h3>
                <p className="mt-2 max-w-md text-lg leading-relaxed text-body">{block.text}</p>
                {block.pair ? (
                  // Pair: one screen, as wide as the column. mt-auto keeps the screens in a row lined up.
                  <div className="mt-auto space-y-4 pt-6">
                    {block.images.map((img) => (
                      <ImageSlot
                        key={img.src}
                        src={img.src}
                        alt={img.alt}
                        sizes="(min-width: 768px) 520px, 100vw"
                        className={`${block.aspect ?? "aspect-[1.6]"} w-full rounded-xl`}
                      />
                    ))}
                  </div>
                ) : (
                <div className="mt-auto flex gap-4 pt-6">
                  {block.images.map((img) => (
                    <ImageSlot
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      sizes="224px"
                      className={`${block.aspect ?? "aspect-[1/2]"} shrink-0 rounded-2xl ${block.images.length > 1 ? "w-36 sm:w-44" : "w-48 sm:w-56"}`}
                    />
                  ))}
                </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          single(group)
        ))}
      </div>
    </section>
  );
}

// Make one page for each project that has a caseStudy.
export function generateStaticParams() {
  return projects.filter((p) => p.caseStudy).map((p) => ({ id: p.id }));
}

function findProject(id: string) {
  return projects.find((p) => p.id === id && p.caseStudy);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).id);
  return project ? { title: `${project.title} | Kimberly Goh`, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).id);
  if (!project?.caseStudy) notFound();
  const study = project.caseStudy;

  const facts = [
    { label: "What", body: <p>{study.what}</p> },
    { label: "Why", body: <p>{study.why}</p> },
    {
      label: "Contributions",
      body: <p>{study.contributions}</p>,
    },
    ...(project.link
      ? [
          {
            label: "Link",
            body: (
              <a href={project.link} target="_blank" rel="noreferrer" className="underline decoration-lilac decoration-2 underline-offset-4 hover:text-accent">
                {project.linkLabel ?? project.link.replace(/^https?:\/\//, "")} ↗
              </a>
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <Navbar />
      {/* Full-width hero: main image (blurred, so its own text does not clash) with the big title on top */}
      {/* Full-width screenshot. The screenshot already shows the project name,
          so the page title is for screen readers only. */}
      <header id="top" className="bg-ink">
        <h1 className="sr-only">{project.title}</h1>
        {study.mainImage ? (
          <Image
            src={study.mainImage.src}
            alt={`${project.title} home page`}
            width={study.mainImage.width}
            height={study.mainImage.height}
            sizes="100vw"
            priority
            className="block h-auto w-full"
          />
        ) : (
          <ImageSlot src={project.image} alt="" className="aspect-[1.93] w-full" />
        )}
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-24 md:px-10">
        {/* What, Why, Contributions, Link */}
        <dl className={`mt-12 grid gap-10 border-b border-line pb-14 md:mt-16 lg:gap-12 ${facts.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xl font-medium tracking-tight">{f.label}</dt>
              <dd className="mt-3 leading-relaxed text-body">{f.body}</dd>
            </div>
          ))}
        </dl>

        <Blocks id="inside" title="Take a look inside" blocks={study.inside} pages={study.insidePages} />
        {study.process && <Blocks id="process" title={study.processTitle ?? "How I made it"} blocks={study.process} lilac />}

        {study.limitations && (
          <section aria-labelledby="limits-title" className="mt-20 grid gap-3 md:mt-28 md:grid-cols-[12rem_1fr] md:gap-8">
            <h2 id="limits-title" className="font-mono text-xs text-muted md:pt-2">Limitations</h2>
            <p className="max-w-4xl text-lg leading-relaxed text-body">{study.limitations}</p>
          </section>
        )}

        {/* Next */}
        <div className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <Link href="/#projects" className="font-mono text-xs text-muted hover:text-accent">
            ← All projects
          </Link>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="rounded-full bg-accent px-5 py-2.5 text-sm text-paper hover:opacity-90">
              {project.linkLabel ?? "Visit the site"} ↗
            </a>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
