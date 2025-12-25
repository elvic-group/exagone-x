import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CopyButton } from "@/components/CopyButton";
import { ShareButton } from "@/components/ShareButton";
import { SiteHeader } from "@/components/SiteHeader";
import { getLessonBySlug } from "@/lib/lessons";

type Props = {
  params: Promise<{ slug: string }>;
};

async function getBaseUrl(): Promise<string> {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";

  if (!host) return "";
  return `${proto}://${host}`;
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) notFound();

  const baseUrl = await getBaseUrl();
  const shareUrl = baseUrl ? `${baseUrl}/lessons/${lesson.slug}` : `/lessons/${lesson.slug}`;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />

      <main className="mx-auto max-w-3xl px-5 py-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs text-black/60">
              {lesson.level} · {lesson.minutes} min
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-black">{lesson.title}</h1>
            <p className="mt-2 text-sm text-black/60">{lesson.summary}</p>
          </div>

          <div className="flex items-center gap-2">
            <ShareButton title={`EXAGONE X — ${lesson.title}`} url={shareUrl} />
            <Link
              href="/learn"
              className="inline-flex items-center rounded-md border border-black/10 bg-white px-3 py-1.5 text-sm text-black/80 hover:bg-black/3"
            >
              All lessons
            </Link>
          </div>
        </div>

        <section className="mt-8 grid gap-5">
          {lesson.blocks.map((block, idx) => {
            if (block.type === "text") {
              return (
                <div key={idx} className="rounded-2xl border border-black/10 bg-white p-5">
                  {block.title ? (
                    <h2 className="text-base font-semibold text-black">{block.title}</h2>
                  ) : null}
                  <p className="mt-2 text-sm leading-6 text-black/70">{block.content}</p>
                </div>
              );
            }

            if (block.type === "checklist") {
              return (
                <div key={idx} className="rounded-2xl border border-black/10 bg-white p-5">
                  <h2 className="text-base font-semibold text-black">{block.title}</h2>
                  <ul className="mt-3 grid gap-2 text-sm text-black/70">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-black/40" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }

            return (
              <div key={idx} className="rounded-2xl border border-black/10 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="text-base font-semibold text-black">{block.title}</h2>
                  <CopyButton text={block.prompt} label="Copy prompt" />
                </div>

                <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl border border-black/10 bg-zinc-50 p-4 text-sm leading-6 text-black/80">
                  {block.prompt}
                </pre>

                {block.tip ? (
                  <div className="mt-3 text-sm text-black/60">
                    <span className="font-semibold text-black/70">Tip: </span>
                    {block.tip}
                  </div>
                ) : null}
              </div>
            );
          })}
        </section>

        <div className="mt-10 rounded-2xl border border-black/10 bg-white p-5">
          <div className="text-sm font-semibold text-black">Next step</div>
          <p className="mt-2 text-sm text-black/70">
            Copy one prompt, run it, then change 2 things (your city, your topic, your audience). That is how you learn fast.
          </p>
        </div>
      </main>
    </div>
  );
}
