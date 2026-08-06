import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/publications", label: "Publications" },
  { to: "/teaser", label: "TEASER" },
  { to: "/ap-media", label: "AP Media" },
  { to: "/awards", label: "Awards 2026" },
  { to: "/sponsorship", label: "Sponsor" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center pr-4 pl-3 sm:pr-6 sm:pl-4">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight">FG Media Group</span>
            <span className="block text-[0.6rem] tracking-[0.22em] text-muted-foreground">
              MEDIA · TECHNOLOGY
            </span>
          </span>
        </Link>

        <nav className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 lg:flex xl:gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="group relative rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-gold xl:px-3.5"
            >
              {l.label}
              <span className="absolute bottom-0.5 left-1/2 hidden h-1 w-1 -translate-x-1/2 rounded-full bg-gold group-data-[status=active]:block" />
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Link
            to="/nominate"
            className="hidden rounded-xl bg-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 lg:inline-flex"
          >
            Nominate
          </Link>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-border p-2 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-6 py-4 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: l.to === "/" }}
              className="block rounded-lg px-3 py-3 text-sm text-muted-foreground data-[status=active]:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/nominate"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl bg-gold px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
          >
            Nominate
          </Link>
        </nav>
      )}
    </header>
  );
}
