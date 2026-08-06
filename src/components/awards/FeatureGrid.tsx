import { invigilFeatures } from "@/data/awards";

export function FeatureGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {invigilFeatures.map((f) => (
        <article
          key={f.title}
          className="rounded-2xl border border-border bg-card p-8 transition-colors hover:border-gold/30"
        >
          <f.icon className={`h-8 w-8 ${f.color}`} />
          <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
        </article>
      ))}
    </div>
  );
}
