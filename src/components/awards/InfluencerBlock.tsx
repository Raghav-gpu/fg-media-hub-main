import { INFLUENCER_INTRO, influencerPerks } from "@/data/awards";

export function InfluencerBlock() {
  return (
    <div className="rounded-3xl border border-border bg-surface p-10 md:p-14">
      <p className="section-label">Top 100 Influencers of India 2026</p>
      <h2 className="mt-4 font-serif text-3xl md:text-4xl">
        Celebrating <span className="italic text-gold">National Influence</span>
      </h2>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {INFLUENCER_INTRO}
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {influencerPerks.map((perk) => (
          <div
            key={perk.title}
            className="rounded-2xl border border-border bg-card p-6 text-center"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-gold/10">
              <perk.icon className="h-5 w-5 text-gold" />
            </span>
            <h3 className="mt-4 text-sm font-semibold">{perk.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{perk.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
