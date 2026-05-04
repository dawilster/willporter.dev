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

const CONTENT_DIR = path.resolve(process.cwd(), "content");
const POSTS_DIR = path.join(CONTENT_DIR, "writing");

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

// Generic editable-doc helpers. `doc` is a path relative to `content/`,
// without the `.mdx` suffix — e.g. "about" or "writing/foo".
const DOC_RE = /^[a-z0-9][a-z0-9/-]*[a-z0-9]$/;

function resolveDoc(doc: string): string {
  if (!DOC_RE.test(doc) || doc.includes("..")) {
    throw new Error(`Invalid doc id: ${doc}`);
  }
  const file = path.resolve(CONTENT_DIR, `${doc}.mdx`);
  if (file !== CONTENT_DIR && !file.startsWith(CONTENT_DIR + path.sep)) {
    throw new Error("Path traversal attempt");
  }
  return file;
}

export function getDocSource(doc: string): string | null {
  try {
    const file = resolveDoc(doc);
    if (!fs.existsSync(file)) return null;
    return fs.readFileSync(file, "utf8");
  } catch {
    return null;
  }
}

export function writeDocSource(doc: string, content: string): void {
  // Caller (dev-only route handler) is responsible for the env gate.
  const file = resolveDoc(doc);
  fs.writeFileSync(file, content, "utf8");
}

// Backwards-compat thin wrappers used by the post page.
export function getPostSource(slug: string): string | null {
  return getDocSource(`writing/${slug}`);
}

export function writePostSource(slug: string, content: string): void {
  writeDocSource(`writing/${slug}`, content);
}
