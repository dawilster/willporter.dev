import type { Metadata } from "next";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "What I'm building — software, native iOS, industrial IT, and small language models.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <header className="mb-16 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle mb-4">
          projects
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl font-light tracking-tight leading-[1.05]">
          What I&rsquo;m building.
        </h1>
        <p className="mt-6 text-lg text-fg-muted leading-relaxed">
          A mix of products, client work, and side experiments. The thread
          across all of them: real users, real constraints, and shipping
          something that actually runs.
        </p>
      </header>

      <div className="space-y-px bg-border border border-border rounded-lg overflow-hidden">
        {projects.map((p) => (
          <article
            key={p.slug}
            id={p.slug}
            className="bg-bg p-8 sm:p-10 grid sm:grid-cols-[1fr_2fr] gap-8 scroll-mt-24"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-fg-subtle">
                  {p.year}
                </span>
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 rounded border ${statusClass(
                    p.status,
                  )}`}
                >
                  {p.status}
                </span>
              </div>
              <h2 className="font-serif text-3xl font-medium tracking-tight leading-tight">
                {p.name}
              </h2>
              <p className="text-sm text-fg-muted italic">{p.tagline}</p>
            </div>

            <div className="flex flex-col gap-5">
              <p className="text-base leading-relaxed text-fg">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs text-fg-muted px-2.5 py-1 border border-border rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
              {p.links && p.links.length > 0 && (
                <div className="flex flex-wrap gap-4 font-mono text-xs">
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function statusClass(status: string) {
  const map: Record<string, string> = {
    live: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    shipping:
      "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    "in development":
      "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
    client:
      "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20",
  };
  return map[status] ?? "border-border text-fg-subtle";
}
