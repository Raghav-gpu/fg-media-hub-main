import { ClipboardList, Gavel, SearchCheck, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { selectionTimeline } from "@/data/awards";

const stepIcons: LucideIcon[] = [ClipboardList, SearchCheck, Users, Gavel];

export function ProcessTimeline() {
  return (
    <div className="relative">
      {/* Desktop */}
      <div className="hidden lg:grid lg:grid-cols-4 lg:gap-4">
        {selectionTimeline.map((item, i) => {
          const Icon = stepIcons[i] ?? ClipboardList;
          return (
            <div key={item.step} className="relative flex flex-col">
              {i < selectionTimeline.length - 1 && (
                <div
                  className="absolute top-9 left-[calc(50%+2rem)] hidden h-px w-[calc(100%-4rem)] bg-gradient-to-r from-gold/50 to-gold/20 lg:block"
                  aria-hidden
                />
              )}
              <article className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-gold/30">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold font-serif text-sm font-semibold text-primary-foreground">
                    {item.step}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold/10">
                    <Icon className="h-5 w-5 text-gold" />
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </article>
            </div>
          );
        })}
      </div>

      {/* Tablet: 2x2 */}
      <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:hidden">
        {selectionTimeline.map((item, i) => {
          const Icon = stepIcons[i] ?? ClipboardList;
          return (
            <article
              key={item.step}
              className="flex flex-col rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold font-serif text-sm font-semibold text-primary-foreground">
                  {item.step}
                </span>
                <Icon className="h-5 w-5 text-gold" />
              </div>
              <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="space-y-4 sm:hidden">
        {selectionTimeline.map((item, i) => {
          const Icon = stepIcons[i] ?? ClipboardList;
          return (
            <div key={item.step} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-serif text-sm font-semibold text-primary-foreground">
                  {item.step}
                </span>
                {i < selectionTimeline.length - 1 && (
                  <div className="my-2 w-px flex-1 min-h-8 bg-gold/30" />
                )}
              </div>
              <article className="flex-1 rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-gold" />
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
