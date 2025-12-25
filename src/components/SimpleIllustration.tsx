import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle: string;
  icon: "chip" | "prompt" | "web";
};

function Chip() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="14" y="14" width="36" height="36" rx="6" stroke="currentColor" strokeWidth="2" />
      <rect x="24" y="24" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M32 6V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 50V58" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 32H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M50 32H58" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Prompt() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 18C14 15.7909 15.7909 14 18 14H46C48.2091 14 50 15.7909 50 18V38C50 40.2091 48.2091 42 46 42H28L18 50V42H18C15.7909 42 14 40.2091 14 38V18Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M22 24H42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 30H38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 36H34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Web() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="12" y="16" width="40" height="32" rx="6" stroke="currentColor" strokeWidth="2" />
      <path d="M12 24H52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 20H20.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M26 20H26.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 20H32.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 32H42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 38H38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Frame({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6">
      <div className="flex items-start gap-4">
        <div className="text-black/80">{children}</div>
        <div>
          <div className="text-base font-semibold text-black">{title}</div>
          <div className="mt-1 text-sm text-black/60">{subtitle}</div>
        </div>
      </div>
    </div>
  );
}

export function SimpleIllustration({ title, subtitle, icon }: Props) {
  if (icon === "chip") {
    return (
      <Frame title={title} subtitle={subtitle}>
        <Chip />
      </Frame>
    );
  }

  if (icon === "prompt") {
    return (
      <Frame title={title} subtitle={subtitle}>
        <Prompt />
      </Frame>
    );
  }

  return (
    <Frame title={title} subtitle={subtitle}>
      <Web />
    </Frame>
  );
}
