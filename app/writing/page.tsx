import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes from the workshop — industrial IT, native iOS, small language models, and the things I learn while building.",
};

export default function WritingIndex() {
  const posts = getAllPosts();

  // Group posts by year
  const grouped = posts.reduce<Record<string, typeof posts>>((acc, post) => {
    const year = post.date.slice(0, 4) || "drafts";
    (acc[year] ??= []).push(post);
    return acc;
  }, {});
  const years = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <header className="mb-16 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle mb-4">
          writing
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl font-light tracking-tight leading-[1.05]">
          Notes from
          <br />
          the workshop.
        </h1>
        <p className="mt-6 text-lg text-fg-muted leading-relaxed">
          Long-form thinking on what I&rsquo;m building — industrial IT,
          native iOS, evals on small language models, and the strange
          territory between them.
        </p>
      </header>

      {years.map((year) => (
        <section key={year} className="mb-14">
          <div className="flex items-baseline gap-4 mb-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">
              {year}
            </h2>
            <span className="flex-1 h-px bg-border" />
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {grouped[year].map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/writing/${post.slug}`}
                  className="group block py-6"
                >
                  <div className="flex items-baseline gap-4 mb-2">
                    <time className="font-mono text-xs text-fg-subtle">
                      {formatDate(post.date)}
                    </time>
                    <span className="font-mono text-[10px] text-fg-subtle uppercase tracking-wider">
                      · {post.reading}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium leading-tight group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-base text-fg-muted leading-relaxed">
                    {post.description}
                  </p>
                  {post.tags?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {post.tags.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] text-fg-subtle"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {posts.length === 0 && (
        <p className="font-mono text-sm text-fg-muted">
          Nothing published yet. Soon.
        </p>
      )}
    </div>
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
