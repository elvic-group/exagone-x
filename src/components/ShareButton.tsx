"use client";

import { useCallback, useMemo, useState } from "react";

type Props = {
  title: string;
  text?: string;
  url: string;
};

function ShareIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 8C17.1046 8 18 7.10457 18 6C18 4.89543 17.1046 4 16 4C14.8954 4 14 4.89543 14 6C14 7.10457 14.8954 8 16 8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M6 14C7.10457 14 8 13.1046 8 12C8 10.8954 7.10457 10 6 10C4.89543 10 4 10.8954 4 12C4 13.1046 4.89543 14 6 14Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16 20C17.1046 20 18 19.1046 18 18C18 16.8954 17.1046 16 16 16C14.8954 16 14 16.8954 14 18C14 19.1046 14.8954 20 16 20Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8 12L14 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 12L14 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ShareButton({ title, text, url }: Props) {
  const [done, setDone] = useState(false);

  const canShare = useMemo(() => {
    return typeof navigator !== "undefined" && typeof navigator.share === "function";
  }, []);

  const canCopy = useMemo(() => {
    return typeof navigator !== "undefined" && !!navigator.clipboard;
  }, []);

  const onShare = useCallback(async () => {
    if (canShare) {
      await navigator.share({ title, text, url });
      return;
    }

    if (!canCopy) return;

    await navigator.clipboard.writeText(url);
    setDone(true);
    window.setTimeout(() => setDone(false), 1200);
  }, [canCopy, canShare, text, title, url]);

  return (
    <button
      type="button"
      onClick={onShare}
      className="inline-flex items-center gap-2 rounded-md border border-black/10 bg-white px-3 py-1.5 text-sm text-black hover:bg-black/[0.03] active:bg-black/[0.06] disabled:cursor-not-allowed disabled:opacity-50"
      disabled={!canShare && !canCopy}
      aria-label="Share"
    >
      <ShareIcon className="opacity-80" />
      <span className="select-none">{done ? "Link copied" : "Share"}</span>
    </button>
  );
}
