import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/rooms", label: "Rooms & Pricing" },
  { to: "/facilities", label: "Facilities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function MenuIcon({ open }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {open ? (
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-ink/10 pt-[env(safe-area-inset-top)]">
      <div className="relative z-50 max-w-6xl mx-auto px-4 sm:px-6 md:px-10 h-14 md:h-20 flex items-center justify-between gap-4">
        <NavLink to="/" className="flex flex-col leading-tight min-w-0">
          <span className="font-serif font-bold text-lg sm:text-xl text-ink truncate">AG Hostel</span>
          <span className="text-[10px] sm:text-[11px] text-muted tracking-wide truncate">
            A Home Away From Home
          </span>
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

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-ink border border-ink/15 rounded-full touch-manipulation shrink-0"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {menuOpen && (
        <>
          <button
            type="button"
            className="md:hidden fixed inset-0 z-40 bg-ink/30 touch-manipulation"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-nav"
            className="md:hidden fixed inset-x-0 top-[calc(3.5rem+env(safe-area-inset-top))] z-50 bg-cream border-b border-ink/10 shadow-lg max-h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] overflow-y-auto"
          >
            <ul className="px-4 py-2">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      "flex items-center min-h-[48px] text-base font-medium border-b border-ink/5 last:border-0 touch-manipulation " +
                      (isActive ? "text-terracotta" : "text-ink/85 active:text-terracotta")
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </header>
  );
}
