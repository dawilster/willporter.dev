import type { Metadata } from "next";
import { EditPanel } from "@/app/_components/edit-panel";
import { getDocSource } from "@/lib/posts";
import AboutMdx from "@/content/about.mdx";

const isDev = process.env.NODE_ENV === "development";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Will Porter — software, freediving, industrial IT, and small language models.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle mb-4">
        about
      </p>
      <h1 className="font-serif text-5xl sm:text-6xl font-light tracking-tight leading-[1.05] mb-12">
        From Qantas, to the
        <br />
        <span className="italic text-accent">ocean</span>, to a workshop
        <br />
        in Cairns.
      </h1>

      <div className="prose">
        <AboutMdx />
      </div>

      {isDev && (
        <EditPanel doc="about" initialSource={getDocSource("about") ?? ""} />
      )}
    </div>
  );
}
