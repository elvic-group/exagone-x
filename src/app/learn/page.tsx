import Link from "next/link";

import { lessons } from "@/lib/lessons";
import { SiteHeader } from "@/components/SiteHeader";

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-5 py-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-black">Learning Paths</h1>
            <p className="mt-2 max-w-2xl text-sm text-black/60">
              Start simple. Learn how to talk to AI, then use it to build real things.
            </p>
          </div>
          <Link
            href="/"
            className="hidden rounded-md border border-black/10 bg-white px-3 py-2 text-sm text-black/80 hover:bg-black/[0.03] sm:inline-flex"
          >
            Back home
          </Link>
        </div>

        <section className="mt-8 grid gap-4">
          {lessons.map((lesson) => (
            <Link
              key={lesson.slug}
              href={`/lessons/${lesson.slug}`}
              className="group rounded-2xl border border-black/10 bg-white p-5 hover:bg-black/[0.02]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-base font-semibold text-black group-hover:underline">
                    {lesson.title}
                  </div>
                  <div className="mt-1 text-sm text-black/60">{lesson.summary}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-black/10 px-2 py-1 text-xs text-black/70">
                    {lesson.level}
                  </span>
                  <span className="rounded-full border border-black/10 px-2 py-1 text-xs text-black/70">
                    {lesson.minutes} min
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </section>

        <section className="mt-10 rounded-2xl border border-black/10 bg-white p-5">
          <h2 className="text-base font-semibold text-black">How to use this platform</h2>
          <div className="mt-2 grid gap-2 text-sm text-black/70">
            <p>
              1. Open a lesson.
            </p>
            <p>
              2. Copy the example prompt.
            </p>
            <p>
              3. Paste into your AI tool (ChatGPT, Copilot, Gemini, etc.).
            </p>
            <p>
              4. Change the prompt to your own project (school, business, coding).
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
