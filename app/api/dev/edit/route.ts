import { NextResponse } from "next/server";
import { writeDocSource } from "@/lib/posts";

// Hard guard: this route is *only* mounted in dev. In production builds the
// handler returns 404, regardless of how it was reached.
const isDev = process.env.NODE_ENV === "development";

export async function POST(req: Request) {
  if (!isDev) {
    return new NextResponse("Not Found", { status: 404 });
  }

  let body: { doc?: string; content?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { doc, content } = body;
  if (typeof doc !== "string" || typeof content !== "string") {
    return NextResponse.json(
      { error: "doc and content required" },
      { status: 400 },
    );
  }

  if (content.length > 1_000_000) {
    return NextResponse.json({ error: "Content too large" }, { status: 413 });
  }

  try {
    writeDocSource(doc, content);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Write failed" },
      { status: 400 },
    );
  }
}
