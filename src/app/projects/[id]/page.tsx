import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageSlot } from "@/components/ImageSlot";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/features/contact/Footer";
import { projects } from "@/features/projects/data";
import type { CaseStudyBlock } from "@/types";

type Props = { params: Promise<{ id: string }> };

// A titled list of blocks: label on the left, title and text, then images.
function Blocks({ id, title, blocks, lilac = false }: { id: string; title: string; blocks: CaseStudyBlock[]; lilac?: boolean }) {
  // lilac: a full-width lilac band behind the section
  const band = lilac
    ? "relative isolate py-20 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-lilac md:py-28"
    : "";
  return (
    <section aria-labelledby={`${id}-title`} className={`mt-20 md:mt-28 ${band}`}>
      <h2 id={`${id}-title`} className="text-3xl font-medium tracking-tight md:text-4xl">
        {title}
      </h2>
      <div className="mt-10 space-y-20 md:space-y-28">
        {blocks.map((block) => (
          <article key={block.title}>
            <div className="grid gap-3 md:grid-cols-[12rem_1fr] md:gap-8">
              <span className="font-mono text-xs text-muted md:pt-2">{block.label}</span>
              <div className="max-w-2xl">
                <h3 className="text-2xl font-medium tracking-tight">{block.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-body">{block.text}</p>
                {block.compact && block.images[0] && (
                  <figure className="mt-8 max-w-md">
                    <ImageSlot src={block.images[0].src} alt={block.images[0].alt} sizes="448px" className="aspect-[1.93] rounded-xl" />
                    {block.caption && <figcaption className="mt-3 font-mono text-xs text-muted">{block.caption}</figcaption>}
                  </figure>
                )}
              </div>
            </div>
            {!block.compact && (
            <figure className="mt-8">
              {block.images.length === 0 ? (
                <ImageSlot src={null} alt="" hint="Image" className={`aspect-[16/9] rounded-xl ${lilac ? "!bg-paper" : "!bg-lilac"}`} />
              ) : (
                <div className={`grid gap-4 ${block.images.length > 1 ? "md:grid-cols-2" : ""} ${block.columns === 3 ? "lg:grid-cols-3" : ""}`}>
                  {block.images.map((img) => (
                    <ImageSlot
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      sizes={block.images.length > 1 ? (block.columns === 3 ? "(min-width: 1024px) 352px, (min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 528px, 100vw") : "(min-width: 1152px) 1072px, 100vw"}
                      className="aspect-[1.93] rounded-xl"
                    />
                  ))}
                </div>
              )}
              {block.caption && <figcaption className="mt-3 font-mono text-xs text-muted">{block.caption}</figcaption>}
            </figure>
            )}
          </article>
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
  return project ? { title: `${project.title} · Kimberly`, description: project.summary } : {};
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
                {project.link.replace(/^https?:\/\//, "")} ↗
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
        <dl className="mt-12 grid gap-10 border-b border-line pb-14 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-12">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xl font-medium tracking-tight">{f.label}</dt>
              <dd className="mt-3 leading-relaxed text-body">{f.body}</dd>
            </div>
          ))}
        </dl>

        <Blocks id="inside" title="Take a look inside" blocks={study.inside} />
        {study.process && <Blocks id="process" title="How I made it" blocks={study.process} lilac />}

        {/* Next */}
        <div className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <Link href="/#projects" className="font-mono text-xs text-muted hover:text-accent">
            ← All projects
          </Link>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="rounded-full bg-accent px-5 py-2.5 text-sm text-paper hover:opacity-90">
              Visit the site ↗
            </a>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
