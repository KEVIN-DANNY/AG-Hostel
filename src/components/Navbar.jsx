import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/rooms", label: "Rooms & Pricing" },
  { to: "/facilities", label: "Facilities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-ink/10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <NavLink to="/" className="flex flex-col leading-tight">
          <span className="font-serif font-bold text-xl text-ink">AG Hostel</span>
          <span className="text-[11px] text-muted tracking-wide">A Home Away From Home</span>
        </NavLink>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive ? "text-terracotta" : "text-ink/80 hover:text-terracotta transition-colors"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a
          href="tel:+919994251021"
          className="md:hidden text-terracotta text-sm font-semibold border border-terracotta rounded-full px-3 py-1.5"
        >
          Call
        </a>
      </div>

      {/* Mobile nav row */}
      <nav className="md:hidden flex items-center gap-5 overflow-x-auto px-6 pb-3 text-sm font-medium">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              "whitespace-nowrap " + (isActive ? "text-terracotta" : "text-ink/70")
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
