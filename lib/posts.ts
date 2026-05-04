import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  reading: string;
  draft?: boolean;
};

const POSTS_DIR = path.join(process.cwd(), "content", "writing");

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const words = content.split(/\s+/).length;
    const reading = `${Math.max(1, Math.round(words / 220))} min read`;
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      date: data.date ?? "",
      tags: data.tags ?? [],
      reading,
      draft: data.draft ?? false,
    } satisfies PostMeta;
  });

  return posts
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}

export function getPostSource(slug: string): string | null {
  const file = path.join(POSTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, "utf8");
}

export function writePostSource(slug: string, content: string): void {
  // Only callable from a dev-only route handler — caller is responsible for
  // gating, but we still belt-and-brace by validating the slug shape and
  // resolving the path inside POSTS_DIR.
  if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
    throw new Error(`Invalid slug: ${slug}`);
  }
  const file = path.resolve(POSTS_DIR, `${slug}.mdx`);
  if (!file.startsWith(path.resolve(POSTS_DIR) + path.sep)) {
    throw new Error("Path traversal attempt");
  }
  fs.writeFileSync(file, content, "utf8");
}
