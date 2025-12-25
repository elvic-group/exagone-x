import Link from "next/link";

import { SimpleIllustration } from "@/components/SimpleIllustration";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-5 py-12">
        <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-xs text-black/70">
              Simple lessons · Real examples · DRC-friendly
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-black sm:text-5xl">
              EXAGONE X
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-black/70">
              A simple platform to teach youth in DRC how to use AI to build real things: school
              summaries, CVs, posters, small websites, and small apps.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/learn"
                className="inline-flex items-center justify-center rounded-md bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-black/90"
              >
                Start learning
              </Link>
              <Link
                href="/lessons/prompting-basics"
                className="inline-flex items-center justify-center rounded-md border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-black/80 hover:bg-black/3"
              >
                See a lesson
              </Link>
            </div>

            <div className="mt-6 text-xs text-black/60">
              Tip: Use the Copy buttons in lessons to copy prompts fast.
            </div>
          </div>

          <div className="grid gap-4">
            <SimpleIllustration
              icon="chip"
              title="Understand AI"
              subtitle="Know what AI is (and what it is not)."
            />
            <SimpleIllustration
              icon="prompt"
              title="Write strong prompts"
              subtitle="Role + Goal + Context + Format + Example."
            />
            <SimpleIllustration
              icon="web"
              title="Build projects"
              subtitle="Web pages, posters, plans, and code — step by step."
            />
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-black/10 bg-white p-6">
          <h2 className="text-base font-semibold text-black">What you will learn first</h2>
          <div className="mt-3 grid gap-3 text-sm text-black/70">
            <div className="flex gap-3">
              <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-black/40" />
              <div>
                <span className="font-semibold text-black/80">AI Basics</span> — how to use AI
                safely.
              </div>
            </div>
            <div className="flex gap-3">
              <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-black/40" />
              <div>
                <span className="font-semibold text-black/80">Prompting</span> — get better
                answers with simple structure.
              </div>
            </div>
            <div className="flex gap-3">
              <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-black/40" />
              <div>
                <span className="font-semibold text-black/80">Build Stuff</span> — copy examples,
                then customize for your city, your school, your business.
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
