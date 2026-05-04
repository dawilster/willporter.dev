import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import "./globals.css";

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'dark' || stored === 'light'
      ? stored
      : (prefersDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (_) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://willporter.dev"),
  title: {
    default: "Will Porter — builder, thinker, industrial IT",
    template: "%s · Will Porter",
  },
  description:
    "Will Porter — software, native iOS, industrial IT, and small language models. Building from Far North Queensland.",
  openGraph: {
    title: "Will Porter",
    description:
      "Software, native iOS, industrial IT, and small language models.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm tracking-tight hover:text-accent transition-colors flex items-center gap-2"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-accent" />
          willporter.dev
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <NavLink href="/projects">projects</NavLink>
          <NavLink href="/writing">writing</NavLink>
          <NavLink href="/about">about</NavLink>
          <a
            href="mailto:will@willporter.dev"
            className="font-mono text-xs px-3 py-1.5 ml-2 border border-border-strong rounded-full hover:border-accent hover:text-accent transition-colors"
          >
            get in touch
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-mono text-xs px-3 py-1.5 text-fg-muted hover:text-fg transition-colors"
    >
      {children}
    </Link>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="mx-auto max-w-5xl px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="font-mono text-xs text-fg-subtle">
          <span className="text-fg-muted">Will Porter</span> · Cairns, FNQ ·
          built {new Date().getFullYear()}
        </div>
        <div className="font-mono text-xs flex gap-5 text-fg-subtle">
          <a href="https://github.com/" className="hover:text-accent">
            github
          </a>
          <a href="/writing/feed.xml" className="hover:text-accent">
            rss
          </a>
          <a href="mailto:will@willporter.dev" className="hover:text-accent">
            email
          </a>
        </div>
      </div>
    </footer>
  );
}
