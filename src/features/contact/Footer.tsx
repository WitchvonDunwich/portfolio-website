import { profile } from "@/config/profile";

// Dark footer. It is also the "Contact" section that the navbar links to.
export function Footer() {
  const links = [
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
    { label: "Resume", href: profile.cvUrl },
  ];

  return (
    <footer id="contact" aria-labelledby="contact-title" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-20 md:px-10 md:pt-28">
        <h2 id="contact-title" className="text-4xl font-medium leading-tight tracking-tight md:text-6xl">
          Want to work together?
          <br />
          <span className="text-support">Say hello.</span>
        </h2>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block text-lg underline decoration-white/30 underline-offset-4 hover:text-lilac hover:decoration-lilac md:text-xl"
        >
          {profile.email}
        </a>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[13px]">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.label === "Email" ? {} : { target: "_blank", rel: "noreferrer" })}
                className="hover:text-lilac"
              >
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex items-center justify-between gap-4 border-t border-white/15 pt-6 font-mono text-[11px] text-support">
          <p>© 2026 {profile.name}</p>
          <a href="#top" className="hover:text-lilac">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
