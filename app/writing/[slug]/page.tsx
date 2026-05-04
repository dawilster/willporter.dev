import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostSlugs, getPostSource } from "@/lib/posts";
import { EditPanel } from "@/app/_components/edit-panel";

const isDev = process.env.NODE_ENV === "development";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getAllPosts().find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getAllPosts().find((p) => p.slug === slug);
  if (!post) notFound();

  const Mdx = (await import(`@/content/writing/${slug}.mdx`)).default;

  return (
    <article className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      <Link
        href="/writing"
        className="font-mono text-xs text-fg-muted hover:text-accent inline-flex items-center gap-2 mb-12"
      >
        ← all writing
      </Link>

      <header className="mb-12 pb-8 border-b border-border">
        <div className="flex flex-wrap items-baseline gap-3 font-mono text-xs text-fg-subtle mb-5">
          <time>{formatDate(post.date)}</time>
          <span>·</span>
          <span className="uppercase tracking-wider">{post.reading}</span>
          {post.tags?.length > 0 && (
            <>
              <span>·</span>
              {post.tags.map((t) => (
                <span key={t}>#{t}</span>
              ))}
            </>
          )}
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-tight leading-[1.1]">
          {post.title}
        </h1>
        <p className="mt-5 text-lg text-fg-muted leading-relaxed">
          {post.description}
        </p>
      </header>

      <div className="prose">
        <Mdx />
      </div>

      <footer className="mt-20 pt-8 border-t border-border font-mono text-xs text-fg-muted">
        <p>
          Thanks for reading. If this resonated, drop me a line at{" "}
          <a
            href="mailto:will@willporter.dev"
            className="text-accent hover:underline"
          >
            will@willporter.dev
          </a>
          .
        </p>
      </footer>

      {isDev && (
        <EditPanel
          doc={`writing/${slug}`}
          initialSource={getPostSource(slug) ?? ""}
        />
      )}
    </article>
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
