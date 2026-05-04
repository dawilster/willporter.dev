export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  status: "live" | "in development" | "shipping" | "client";
  year: string;
  links?: { label: string; href: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "fnq-controls-tech",
    name: "FNQ Controls Tech",
    tagline:
      "Industrial HMI repair, backup, and reverse engineering — Cairns and Far North Queensland.",
    description:
      "A small services business for industrial touchscreens and PLCs. The kind of work most automation companies refuse: dead Weintek panels, lost Touchwin programs, obsolete controllers nobody wants to touch. Site, SEO, and intake flow all built from scratch.",
    stack: ["Eleventy", "Schema.org", "Local SEO", "Modbus TCP", "Delta PLC"],
    status: "live",
    year: "2026",
    featured: true,
    links: [
      {
        label: "fnqcontrolstech.com.au",
        href: "https://fnqcontrolstech.com.au",
      },
    ],
  },
  {
    slug: "reefchat",
    name: "ReefChat",
    tagline:
      "AI enquiry agent for tour operators — sounds like a local on the boat, not a chatbot.",
    description:
      "Scrapes a tour operator's site (tours, pricing, FAQs, booking links), detects the booking platform (CustomLinc, FareHarbor, Rezdy), and serves a consultative-selling chat that drops the right product link at the right moment. LLM-agnostic, multilingual, iMessage-style UI.",
    stack: ["TypeScript", "Anthropic", "OpenAI-compatible", "Web scraping"],
    status: "shipping",
    year: "2026",
    featured: true,
    links: [{ label: "reefchat.com.au", href: "https://reefchat.com.au" }],
  },
  {
    slug: "deep",
    name: "DEEP",
    tagline:
      "Native iOS app for freediving — guided meditation, breath training, CO₂ tables, and a leveling system.",
    description:
      "SwiftUI + Core Data, built end-to-end as a solo project. Albums of meditations, dynamic audio, breath tables, sessions, a progression system, and a home-screen widget. Offline-first; quiet by design.",
    stack: ["Swift", "SwiftUI", "Core Data", "WidgetKit", "AVFoundation"],
    status: "live",
    year: "2026",
    featured: true,
    links: [
      {
        label: "freedivephilosophy.com",
        href: "https://freedivephilosophy.com",
      },
    ],
  },
  {
    slug: "memoryshare",
    name: "MemoryShare (client)",
    tagline:
      "Live streaming iOS app for funeral homes — RTMP/SRT pipeline, audio mixer, dual-camera.",
    description:
      "Native iOS work for a US client. Refactored the live-streaming pipeline on top of HaishinKit, debugged audio mixer output formats, designed a v2 testing strategy, and shipped reliability fixes for memorial broadcasts where you cannot retry.",
    stack: ["Swift", "HaishinKit", "RTMP", "AVAudioEngine", "Bugsnag"],
    status: "client",
    year: "2025–2026",
  },
  {
    slug: "speechheroes",
    name: "SpeechHeroes",
    tagline:
      "AI comic builder for speech therapists — articulation, language, social-emotional learning.",
    description:
      "Generates bespoke educational comics for therapy targets — articulation drills, story structure, functional communication. Multi-model image pipeline through the Vercel AI Gateway, with fallbacks. Built for therapists who run out of materials by Wednesday.",
    stack: ["React", "Vite", "AI Gateway", "Gemini", "Vitest"],
    status: "live",
    year: "2026",
    links: [
      { label: "speechheroes.com.au", href: "https://speechheroes.com.au" },
    ],
  },
  {
    slug: "narra-springs",
    name: "Narra Springs",
    tagline:
      "Showcase site for a property in Romblon, Philippines — ancient narra trees and freshwater springs.",
    description:
      "A quiet single-page showcase for a piece of land that mostly speaks for itself. Photography, story, and a soft enquiry path for serious buyers.",
    stack: ["React", "Vite", "Vercel"],
    status: "live",
    year: "2026",
    links: [{ label: "narrasprings.com", href: "https://narrasprings.com" }],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
