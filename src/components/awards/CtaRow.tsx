import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

type CtaRowProps = {
  primary?: { to: string; label: string };
  secondary?: { to: string; label: string };
  className?: string;
};

export function CtaRow({ primary, secondary, className = "" }: CtaRowProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {primary && (
        <Link
          to={primary.to}
          className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {primary.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
      {secondary && (
        <Link
          to={secondary.to}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/80 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-gold/30"
        >
          {secondary.label}
        </Link>
      )}
    </div>
  );
}
