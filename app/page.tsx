import Link from "next/link";
import { featuredProjects } from "@/lib/projects";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative border-b border-border overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
        <div className="relative mx-auto max-w-5xl px-6 py-24 sm:py-32">
          <div className="font-mono text-xs text-fg-subtle mb-6 flex items-center gap-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>currently building from Cairns, FNQ</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.05] max-w-3xl">
            Software, native iOS,
            <br />
            and the unglamorous edge
            <br />
            of <span className="italic text-accent">industrial IT</span>.
          </h1>

          <p className="mt-8 max-w-xl text-lg text-fg-muted leading-relaxed">
            I&rsquo;m Will Porter — a builder. I write SwiftUI for the App
            Store, ship full-stack web for clients, and spend my evenings
            reverse-engineering obsolete touchscreens on factory floors and
            evaluating small language models against frontier ones.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 font-mono text-xs">
            <Link
              href="/writing"
              className="px-4 py-2 bg-fg text-bg rounded-full hover:bg-accent transition-colors"
            >
              read the writing →
            </Link>
            <Link
              href="/projects"
              className="px-4 py-2 border border-border-strong rounded-full hover:border-accent hover:text-accent transition-colors"
            >
              see what I&rsquo;m building
            </Link>
          </div>
        </div>
      </section>

      {/* Currently */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <SectionLabel>currently</SectionLabel>
          <div className="grid sm:grid-cols-3 gap-px bg-border mt-6 border border-border">
            <CurrentlyCard
              kind="building"
              title="Milo"
              detail="A local-only, privacy-focused GPT. Running quantised SLMs on consumer hardware, with eval harnesses to keep me honest."
            />
            <CurrentlyCard
              kind="working"
              title="Industrial IT, FNQ"
              detail="Reverse-engineering a TouchWin TG765-MT HMI on a roll form machine. Modbus discovery, register mapping, panel migration."
            />
            <CurrentlyCard
              kind="shipping"
              title="DEEP for iOS"
              detail="Native SwiftUI freediving app — guided meditation, CO₂ tables, leveling system, home-screen widget."
            />
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="flex items-end justify-between mb-8">
            <SectionLabel>selected work</SectionLabel>
            <Link
              href="/projects"
              className="font-mono text-xs text-fg-muted hover:text-accent"
            >
              view all →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((p) => (
              <div
                key={p.slug}
                className="group relative flex flex-col p-6 border border-border rounded-lg hover:border-fg/30 transition-colors"
              >
                <Link
                  href={`/projects#${p.slug}`}
                  className="absolute inset-0 rounded-lg"
                  aria-label={`Read more about ${p.name}`}
                />
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                    {p.year}
                  </span>
                  <StatusBadge status={p.status} />
                </div>
                <h3 className="font-serif text-2xl font-medium leading-tight group-hover:text-accent transition-colors">
                  {p.name}
                </h3>
                <p className="mt-3 text-sm text-fg-muted leading-relaxed flex-1">
                  {p.tagline}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  {p.stack.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[10px] text-fg-subtle px-2 py-0.5 border border-border rounded"
                    >
                      {s}
                    </span>
                  ))}
                  {p.links?.[0] && (
                    <a
                      href={p.links[0].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative ml-auto font-mono text-[10px] text-accent hover:underline"
                    >
                      visit ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent writing */}
      <section>
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="flex items-end justify-between mb-8">
            <SectionLabel>recent writing</SectionLabel>
            <Link
              href="/writing"
              className="font-mono text-xs text-fg-muted hover:text-accent"
            >
              all posts →
            </Link>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {recentPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/writing/${post.slug}`}
                  className="group grid sm:grid-cols-[120px_1fr_auto] gap-4 sm:gap-8 py-5 items-baseline"
                >
                  <time className="font-mono text-xs text-fg-subtle">
                    {formatDate(post.date)}
                  </time>
                  <div>
                    <h3 className="font-serif text-xl leading-tight group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-sm text-fg-muted line-clamp-1">
                      {post.description}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-fg-subtle uppercase tracking-wider">
                    {post.reading}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle flex items-center gap-3">
      <span className="inline-block w-6 h-px bg-border-strong" />
      {children}
    </h2>
  );
}

function CurrentlyCard({
  kind,
  title,
  detail,
}: {
  kind: string;
  title: string;
  detail: string;
}) {
  return (
    <div className="bg-bg p-6 flex flex-col gap-3">
      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
        {kind}
      </div>
      <div className="font-serif text-xl font-medium">{title}</div>
      <p className="text-sm text-fg-muted leading-relaxed">{detail}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    live: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    shipping:
      "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    "in development":
      "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
    client:
      "bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20",
  };
  return (
    <span
      className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
        map[status] ?? "border-border text-fg-subtle"
      }`}
    >
      {status}
    </span>
  );
}

function formatDate(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  return d
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toLowerCase();
}
