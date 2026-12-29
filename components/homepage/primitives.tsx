import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./home.module.css";

export function HomeContainer({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10 ${className ?? ""}`}>{children}</div>;
}

export function Eyebrow({ children, index }: { children: ReactNode; index?: string }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c9a961]">
      {index ? <span className="font-mono text-[#c9a961]/70">{index}</span> : null}
      <span aria-hidden className="h-px w-8 bg-[#c9a961]/50" />
      {children}
    </p>
  );
}

type HeadingProps = {
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, index, title, intro, id, align = "left", className }: HeadingProps) {
  const centered = align === "center";
  return (
    <div className={`flex flex-col gap-5 ${centered ? "items-center text-center" : ""} ${className ?? ""}`}>
      {eyebrow ? <Eyebrow index={index}>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className={`${styles.display} text-[2rem] leading-[1.12] text-white sm:text-[2.5rem] lg:text-[2.85rem] ${
          centered ? "max-w-3xl" : "max-w-2xl"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`text-base leading-relaxed text-[#a3a3ab] sm:text-[17px] ${centered ? "max-w-2xl" : "max-w-xl"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-medium text-[#e6cf9a] underline decoration-[#c9a961]/40 underline-offset-4 transition-colors hover:text-white hover:decoration-[#c9a961]"
    >
      {children}
    </Link>
  );
}

type CtaProps = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "ghost";
  external?: boolean;
  className?: string;
};

export function Cta({ href, children, variant = "gold", external, className }: CtaProps) {
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold tracking-tight transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9a961]";
  const look =
    variant === "gold"
      ? styles.btnGold
      : "border border-white/15 bg-white/[0.03] text-white hover:border-[#c9a961]/60 hover:bg-[#c9a961]/[0.06]";
  const cls = `${base} ${look} ${className ?? ""}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className ?? "h-4 w-4"} aria-hidden="true">
      <path d="M4 10h12m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckMark() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a961]" fill="none" aria-hidden="true">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
