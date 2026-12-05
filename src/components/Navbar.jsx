import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useScrollPosition } from "../hooks/useScrollPosition";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";
import { NAV, CALENDLY } from "../data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrollY = useScrollPosition();
  const { pathname } = useLocation();
  const scrolled = scrollY > 24;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "bg-bg/90 backdrop-blur-md border-b border-line"
            : "border-b border-transparent"
        }`}
      >
        <div className="page h-[72px] md:h-20 flex items-center justify-between relative z-[60]">
          <Link
            to="/"
            aria-label="Automation Prime Africa, home"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main">
            {NAV.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`text-sm transition-colors ${pathname === l.path ? "text-ink font-semibold" : "text-muted hover:text-ink"}`}
                aria-current={pathname === l.path ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
            <ThemeToggle />
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book a free call
            </a>
          </nav>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-line text-ink"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-bg transition-opacity duration-300 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="page pt-28 flex flex-col gap-1" aria-label="Mobile">
          {NAV.map((l, i) => (
            <Link
              key={l.path}
              to={l.path}
              className={`display text-4xl py-3 border-b border-line ${pathname === l.path ? "text-ink" : "text-muted"}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8 py-4 text-base"
          >
            Book a free call
          </a>
        </nav>
      </div>
    </>
  );
}
