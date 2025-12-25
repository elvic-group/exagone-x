"use client";

import { useCallback, useMemo, useState } from "react";

type Props = {
  text: string;
  label?: string;
};

function CopyIcon({ className }: { className?: string }) {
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
        d="M9 9H19V19H9V9Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M5 15H4C3.44772 15 3 14.5523 3 14V4C3 3.44772 3.44772 3 4 3H14C14.5523 3 15 3.44772 15 4V5"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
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
        d="M20 7L10 17L4 11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CopyButton({ text, label = "Copy" }: Props) {
  const [copied, setCopied] = useState(false);

  const canCopy = useMemo(() => {
    return typeof navigator !== "undefined" && !!navigator.clipboard;
  }, []);

  const onCopy = useCallback(async () => {
    if (!canCopy) return;

    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }, [canCopy, text]);

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-2 rounded-md border border-black/10 bg-white px-3 py-1.5 text-sm text-black hover:bg-black/[0.03] active:bg-black/[0.06] disabled:cursor-not-allowed disabled:opacity-50"
      disabled={!canCopy}
      aria-label={label}
    >
      {copied ? <CheckIcon className="opacity-80" /> : <CopyIcon className="opacity-80" />}
      <span className="select-none">{copied ? "Copied" : label}</span>
    </button>
  );
}
