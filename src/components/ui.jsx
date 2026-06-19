import { Link } from "react-router-dom";
import { PhoneIcon } from "./Icons";

export function SectionLabel({ children, className = "" }) {
  return (
    <p className={"text-xs font-semibold tracking-[0.18em] uppercase text-terracotta " + className}>
      {children}
    </p>
  );
}

export function PrimaryButton({ to, href, children, className = "" }) {
  const cls =
    "inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-dark active:bg-terracotta-dark text-white text-sm font-semibold px-6 py-3.5 min-h-[48px] rounded-full transition-colors touch-manipulation w-full sm:w-auto " +
    className;
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={cls}>
      {children}
    </Link>
  );
}

export function GhostButton({ to, href, children, className = "" }) {
  const cls =
    "inline-flex items-center justify-center gap-2 border border-terracotta text-terracotta hover:bg-terracotta hover:text-white active:bg-terracotta active:text-white text-sm font-semibold px-6 py-3.5 min-h-[48px] rounded-full transition-colors touch-manipulation w-full sm:w-auto " +
    className;
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={cls}>
      {children}
    </Link>
  );
}

export function CallButton({ label = "+91 99942 51021", className = "" }) {
  return (
    <PrimaryButton href="tel:+919994251021" className={className}>
      <PhoneIcon /> {label}
    </PrimaryButton>
  );
}

export function Card({ children, className = "" }) {
  return (
    <div className={"bg-white border border-ink/10 rounded-2xl " + className}>{children}</div>
  );
}
