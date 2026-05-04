"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Status = "idle" | "saving" | "saved" | "error";

export function EditPanel({
  doc,
  initialSource,
  label,
}: {
  /** Doc id relative to `content/`, no extension. e.g. "writing/foo" or "about". */
  doc: string;
  initialSource: string;
  /** Optional human label for the pill ("edit" by default). */
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState(initialSource);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) setSource(initialSource);
  }, [initialSource, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "s") {
        e.preventDefault();
        save();
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, source]);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => textareaRef.current?.focus());
    }
  }, [open]);

  async function save() {
    setStatus("saving");
    setError(null);
    try {
      const res = await fetch("/api/dev/edit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doc, content: source }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `HTTP ${res.status}`);
      }
      setStatus("saved");
      router.refresh();
      setTimeout(() => setStatus((s) => (s === "saved" ? "idle" : s)), 1500);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Save failed");
    }
  }

  const dirty = source !== initialSource;
  const filePath = `content/${doc}.mdx`;
  const pillLabel = label ?? "edit";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 font-mono text-xs px-4 py-2 rounded-full border border-accent bg-bg/90 backdrop-blur text-accent hover:bg-accent hover:text-accent-fg transition-colors shadow-lg"
        aria-label={`Edit ${doc}`}
      >
        {pillLabel} ✎
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          aria-hidden
        />
      )}

      <aside
        role="dialog"
        aria-label={`Edit MDX source: ${doc}`}
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[640px] max-w-full bg-bg border-l border-border shadow-2xl flex flex-col transition-transform duration-200 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">
              editing
            </span>
            <code className="font-mono text-sm text-fg">{doc}.mdx</code>
            {dirty && (
              <span className="font-mono text-[10px] text-accent">
                · unsaved
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={save}
              disabled={status === "saving" || !dirty}
              className="font-mono text-xs px-3 py-1.5 rounded-full bg-accent text-accent-fg hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            >
              {status === "saving"
                ? "saving…"
                : status === "saved"
                  ? "saved ✓"
                  : "save  ⌘S"}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-mono text-xs px-3 py-1.5 rounded-full border border-border hover:border-accent hover:text-accent transition-colors"
            >
              close  esc
            </button>
          </div>
        </header>

        <textarea
          ref={textareaRef}
          value={source}
          onChange={(e) => setSource(e.target.value)}
          spellCheck
          className="flex-1 w-full font-mono text-[13px] leading-relaxed p-5 bg-bg-elevated text-fg resize-none outline-none border-0 focus:ring-0"
          aria-label={`MDX source for ${doc}`}
        />

        <footer className="px-5 py-3 border-t border-border font-mono text-[11px] text-fg-subtle flex items-center justify-between">
          <span>
            saves to <code className="text-fg-muted">{filePath}</code>
          </span>
          {error && <span className="text-red-500">⚠ {error}</span>}
        </footer>
      </aside>
    </>
  );
}
