import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

function unauthorized() {
  return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const secret = url.searchParams.get("secret");

  if (!process.env.CRON_SECRET) {
    return NextResponse.json(
      { ok: false, error: "CRON_SECRET is not configured" },
      { status: 500 },
    );
  }

  if (!secret || secret !== process.env.CRON_SECRET) return unauthorized();

  const run = await prisma.cronRun.create({
    data: { ok: false, message: "started" },
    select: { id: true },
  });

  try {
    await prisma.cronRun.update({
      where: { id: run.id },
      data: {
        ok: true,
        message: "placeholder: cron connected; research/verify/generate pipeline not yet wired",
        finishedAt: new Date(),
      },
    });

    return NextResponse.json({ ok: true, runId: run.id });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown error";

    await prisma.cronRun.update({
      where: { id: run.id },
      data: { ok: false, message, finishedAt: new Date() },
    });

    return NextResponse.json({ ok: false, runId: run.id, error: message }, { status: 500 });
  }
}
