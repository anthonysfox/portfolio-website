// anthonyfox.dev/resume/<clickId>  ->  logs the click to your Outreach Sheet, then sends them to your resume.
// Env vars on Vercel: RESUME_URL, SHEET_HOOK_URL, CLICK_SECRET
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const resume = process.env.RESUME_URL ?? "https://anthonyfox.dev";
  const hook = process.env.SHEET_HOOK_URL;

  if (hook && /^[a-z0-9]{6,32}$/i.test(id)) {
    const url = new URL(hook);
    url.searchParams.set("id", id);
    url.searchParams.set("t", process.env.CLICK_SECRET ?? "");
    url.searchParams.set(
      "ua",
      (req.headers.get("user-agent") ?? "").slice(0, 200),
    );
    try {
      // Wait for the log so the serverless function isn't stopped before it lands; cap the wait.
      await fetch(url, {
        redirect: "follow",
        signal: AbortSignal.timeout(2500),
        cache: "no-store",
      });
    } catch {
      // Logging failed: still send them to the resume.
    }
  }
  return NextResponse.redirect(resume, 302);
}
