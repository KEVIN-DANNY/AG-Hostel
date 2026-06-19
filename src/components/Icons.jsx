// Lightweight line-icon set, drawn to match the editorial / hand-set feel
// of the rest of the site. All icons inherit color via currentColor so
// they can be tinted with Tailwind text-* classes.

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function ShieldIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function CutleryIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M6 2v8M4 2v5a2 2 0 002 2 2 2 0 002-2V2M6 12v10" />
      <path d="M18 2c-1.5 0-3 2-3 6s1.5 6 3 6M18 2v20" />
    </svg>
  );
}

export function LocationIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.3" />
    </svg>
  );
}

export function PeopleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6" />
      <circle cx="17.5" cy="9" r="2.4" />
      <path d="M14.8 14.3c2.5.2 4.7 2.5 4.7 5.7" />
    </svg>
  );
}

export function DropletIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M12 2.5S5.5 10 5.5 14.5a6.5 6.5 0 0013 0C18.5 10 12 2.5 12 2.5z" />
    </svg>
  );
}

export function FlameIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M12 2.5c1 3-3 4.5-3 8.5a3 3 0 006 0c0-1.5-1-2-1-3.5 1.5 1 3 3 3 5.5a5 5 0 01-10 0c0-4 3-7 5-10.5z" />
    </svg>
  );
}

export function WifiIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M3 8.5a13 13 0 0118 0" />
      <path d="M6.3 12.2a8.5 8.5 0 0111.4 0" />
      <path d="M9.6 15.8a4 4 0 014.8 0" />
      <circle cx="12" cy="19" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SparkleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <path d="M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" />
    </svg>
  );
}

export function PlugIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M9 2v6M15 2v6M7 8h10v3a5 5 0 01-10 0V8z" />
      <path d="M12 16v6" />
    </svg>
  );
}

export function CameraIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M3 8h3.5L8 5.5h8L17.5 8H21v11H3V8z" />
      <circle cx="12" cy="13.2" r="3.4" />
    </svg>
  );
}

export function PersonIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <circle cx="12" cy="7.5" r="3.2" />
      <path d="M5.5 20c0-3.8 2.9-6.8 6.5-6.8s6.5 3 6.5 6.8" />
    </svg>
  );
}

export function CalendarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 9.5h17M8 2.5v4M16 2.5v4" />
    </svg>
  );
}

export function BookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M4 4.5c2-1 5-1 8 0v15c-3-1-6-1-8 0v-15z" />
      <path d="M20 4.5c-2-1-5-1-8 0v15c3-1 6-1 8 0v-15z" />
    </svg>
  );
}

export function PhoneIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...props}>
      <path d="M5 4.5c0-1 .8-1.5 1.6-1.5h2c.6 0 1.1.4 1.3 1l1 2.7c.2.5 0 1.1-.4 1.5l-1.3 1.2a13 13 0 006.4 6.4l1.2-1.3c.4-.4 1-.6 1.5-.4l2.7 1c.6.2 1 .7 1 1.3v2c0 .8-.5 1.6-1.5 1.6C12.5 20 4 11.5 4 6V5z" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" {...base} strokeWidth={2} {...props}>
      <path d="M4 12.5l5 5L20 6" />
    </svg>
  );
}

export function QuoteIcon(props) {
  return (
    <svg viewBox="0 0 32 24" width="36" height="28" {...props} fill="currentColor" stroke="none">
      <path d="M0 24V14.7C0 6.5 4.7 1.3 13 0l1.4 4.1C9 5.5 6.6 8.4 6.3 12.7H13V24H0zm18.6 0V14.7c0-8.2 4.7-13.4 13-14.7l1.4 4.1c-5.4 1.4-7.8 4.3-8.1 8.6H31.6V24H18.6z" />
    </svg>
  );
}

export function AddressIcon(props) {
  return <LocationIcon {...props} />;
}

export function LandmarkIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <path d="M4 21h16M5 21V10M19 21V10M3 10l9-6 9 6M8 21v-6M12 21v-6M16 21v-6" />
    </svg>
  );
}

export function WalkIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" {...base} {...props}>
      <circle cx="13.5" cy="4" r="1.6" fill="currentColor" stroke="none" />
      <path d="M10 8.5l2.5-1.3 2.2 2.3 3 1.3M9 22l2-6.5-1.8-2L11 9M12.2 13.5L15 14.8l1.3 4.7" />
    </svg>
  );
}
