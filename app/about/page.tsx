import type { Metadata } from "next";
import Image from "next/image";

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

      <Figure
        src="/about/portrait.jpg"
        alt="Will Porter, somewhere arid"
        caption="Off the road, between things."
        objectPosition="center 35%"
        priority
      />

      <div className="prose">
        <p>
          I&rsquo;m Will. I spent five years at Qantas building software —
          internal tools, web apps, the unglamorous machinery underneath a big
          airline. It was a good run. I learnt how real systems break and how
          teams of grown-ups actually ship.
        </p>
        <p>
          Then in 2024 I left, mostly because I wanted to find out what I&rsquo;d
          build if nobody was asking me to. The first thing I did was qualify
          as a <strong>freedive instructor</strong>. Not as a career pivot —
          as a way to teach a thing I genuinely loved, and to find out what it
          felt like to make my own practice from scratch.
        </p>

        <h2>DEEP, and the App Store as a teaching tool</h2>
      </div>

      <Figure
        src="/about/freediving.jpg"
        alt="Will in a Bestdive wetsuit during freedive instructor training"
        caption="Freedive instructor training, 2024."
      />

      <div className="prose">
        <p>
          Teaching freediving is mostly about teaching people to slow down —
          their breath, their heart rate, their reactions to discomfort. The
          physical skill is downstream of the mental one. I started building{" "}
          <a href="/projects#deep">DEEP</a> as a way to give my students a
          quiet companion between sessions: guided meditation, CO₂ tables, a
          progression system, no socials, no streaks, no nonsense.
        </p>
        <p>
          DEEP became my first published app. It taught me Swift, SwiftUI,
          Core Data, WidgetKit, and the App Store review process — at the
          pace they actually need to be learnt, which is one shipped feature
          at a time.
        </p>

        <h2>Back to Cairns, and a different kind of software</h2>
        <p>
          When I came back to Cairns I started looking for a kind of software
          work that was actually <em>in demand</em> here — the kind a regional
          business with a real problem might pay for. That ended up being
          industrial IT. Touchscreens that died. Controllers that can&rsquo;t
          be talked to anymore. Programs that nobody backed up.
        </p>
        <p>
          I started{" "}
          <a href="/projects#fnq-controls-tech">FNQ Controls Tech</a> mostly
          to find out whether a software person could be useful in that
          space. The honest answer is: yes, but you have to learn an entirely
          new vocabulary — Modbus, ladder logic, register maps, panel
          schematics — and you have to do it with the resources you have,
          which in regional Australia is a small workshop, a multimeter, a
          laptop, and a lot of patience. I&rsquo;m navigating it the best I
          can.
        </p>

        <h2>The current obsession: small models</h2>
        <p>
          The frontier-model era trained me into a particular shape of
          thinking, and I&rsquo;ve been suspicious of that shape lately. So
          for the last few months I&rsquo;ve been quietly exploring the edges
          of LLMs by going the other direction — running tiny models locally.{" "}
          <strong>Qwen 3.5</strong>, Phi-4 Mini, and others, on consumer
          hardware, with eval harnesses to keep me honest about what they can
          and can&rsquo;t do.
        </p>
        <p>
          You learn things at the small end of the curve that you can&rsquo;t
          learn at the top. How fragile structure is. How much a system
          prompt is actually worth. Where the cliff sits, and what falls off
          it. I&rsquo;m writing about all of this as I go — it&rsquo;s the
          most interesting thing I&rsquo;ve worked on in a long time.
        </p>

        <h2>Get in touch</h2>
        <p>
          Email is best:{" "}
          <a href="mailto:will@willporter.dev">will@willporter.dev</a>. I read
          every message. If you&rsquo;re in FNQ and your machine&rsquo;s
          screen is down, that&rsquo;s the right address too.
        </p>
      </div>
    </div>
  );
}

function Figure({
  src,
  alt,
  caption,
  objectPosition = "center",
  priority,
}: {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
  priority?: boolean;
}) {
  return (
    <figure className="my-10">
      <div className="relative w-full max-w-xs mx-auto aspect-[4/5] rounded-md overflow-hidden border border-border">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="320px"
          style={{ objectPosition }}
          className="object-cover"
          priority={priority}
        />
      </div>
      <figcaption className="font-mono text-xs text-fg-subtle text-center mt-3">
        {caption}
      </figcaption>
    </figure>
  );
}
