import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { FgLogo } from "@/components/brand/FgLogo";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/media", label: "Media Wing" },
  { to: "/technology", label: "Technology" },
  { to: "/automobiles", label: "Automobiles" },
  { to: "/operations", label: "Operations" },
  { to: "/awards", label: "HIT ViERA Awards" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-gold/20 bg-background/90 shadow-[0_4px_30px_rgba(0,0,0,0.35)] backdrop-blur-md">
      <div className="mx-auto w-full max-w-[100%] px-3 sm:px-4 lg:px-5">
        <div className="grid min-h-20 grid-cols-[auto_1fr_auto] items-center gap-2 py-2 lg:gap-3">
          <Link
            to="/"
            className="flex shrink-0 items-center"
            onClick={() => setOpen(false)}
          >
            <FgLogo size="lg" showTagline />
          </Link>

          <div className="hidden min-w-0 justify-center lg:flex">
            <div className="flex flex-nowrap items-center gap-0.5 xl:gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  className="shrink-0 whitespace-nowrap border-b-2 border-transparent px-1.5 py-1.5 text-[0.6875rem] font-medium leading-none text-muted-foreground transition-all duration-300 hover:border-gold/50 hover:text-foreground data-[status=active]:border-gold data-[status=active]:text-gold xl:px-2 xl:text-xs"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
            <Link
              to="/sponsorship"
              className="hidden shrink-0 whitespace-nowrap rounded-xl border border-gold/40 px-3 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold/10 lg:inline-flex xl:px-4 xl:py-2.5 xl:text-sm"
            >
              Sponsor
            </Link>
            <Link
              to="/nominate"
              className="hidden shrink-0 whitespace-nowrap rounded-xl bg-gold px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 lg:inline-flex xl:px-5 xl:py-2.5 xl:text-sm"
            >
              Nominate
            </Link>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="text-gold lg:hidden"
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="space-y-1 border-b border-border bg-surface px-2 pt-2 pb-3 shadow-2xl lg:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: l.to === "/" }}
              className="block w-full rounded-lg px-3 py-3 text-left text-base font-medium text-muted-foreground hover:text-foreground data-[status=active]:bg-accent data-[status=active]:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/sponsorship"
            onClick={() => setOpen(false)}
            className="block w-full rounded-lg border border-gold/30 bg-gold/5 px-3 py-3 text-left text-base font-medium text-gold"
          >
            Sponsor
          </Link>
          <Link
            to="/nominate"
            onClick={() => setOpen(false)}
            className="block w-full rounded-lg bg-gold/10 px-3 py-3 text-left text-base font-medium text-gold"
          >
            Nominate
          </Link>
        </div>
      )}
    </nav>
  );
}
