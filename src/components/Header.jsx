import { useState } from "react";
import { Logo } from "./Logo.jsx";

const whatsappReservation =
  "https://wa.me/2347068318737?text=I%20want%20to%20make%20a%20reservation%20at%20LaBella%20Lounge";

export function Header({ onNavigate, isMenuPage }) {
  const [open, setOpen] = useState(false);

  const navItems = isMenuPage
    ? [
        ["Home", "/"],
        ["Menu", "/menu"],
        ["Location", "/#location"],
        ["Contact", "/#contact"],
      ]
    : [
        ["About", "/#about"],
        ["Menu", "/menu"],
        ["Experience", "/#experience"],
        ["Location", "/#location"],
        ["Contact", "/#contact"],
      ];

  const handleLink = (href) => (event) => {
    if (href.startsWith("/")) {
      event.preventDefault();
      setOpen(false);
      onNavigate(href);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-charcoal/80 px-4 py-3 backdrop-blur-xl md:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <a href="/" onClick={handleLink("/")} aria-label="LaBella Lounge home">
          <Logo compact />
        </a>

        <button
          type="button"
          className="grid h-12 w-12 place-items-center rounded-2xl border border-cream/15 bg-white/10 md:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="grid gap-1.5">
            <span className={`block h-0.5 w-6 rounded bg-cream transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 rounded bg-cream transition ${open ? "-translate-y-0 rotate-[-45deg]" : ""}`} />
          </span>
        </button>

        <nav
          className={`${open ? "pointer-events-auto visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-3 opacity-0"} absolute left-4 right-4 top-20 grid gap-1 rounded-3xl border border-harvest/20 bg-charcoal/95 p-3 shadow-glow backdrop-blur-xl transition md:visible md:static md:flex md:pointer-events-auto md:translate-y-0 md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:opacity-100 md:shadow-none`}
          aria-label="Primary navigation"
        >
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={handleLink(href)}
              className="rounded-2xl px-4 py-3 text-sm font-extrabold uppercase text-cream/78 transition hover:bg-harvest/10 hover:text-harvest md:px-0 md:py-0 md:hover:bg-transparent"
            >
              {label}
            </a>
          ))}
          <a
            href={whatsappReservation}
            target="_blank"
            rel="noopener"
            className="rounded-2xl border border-harvest/35 bg-harvest/15 px-4 py-3 text-sm font-extrabold uppercase text-harvest transition hover:bg-harvest hover:text-charcoal md:rounded-full md:px-5"
          >
            Reserve
          </a>
        </nav>
      </div>
    </header>
  );
}
