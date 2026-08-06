import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PublicationLogo } from "@/components/brand/PublicationLogo";
import type { PublicationId } from "@/data/brands";

export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title: "Our Publications — HIT News, Happy India Times, Kurukshetra" },
      {
        name: "description",
        content:
          "Three national news weeklies in English, Telugu and Kannada with a combined print run of 20 lakh+ copies across India.",
      },
      { property: "og:title", content: "FG Media Group Publications" },
      {
        property: "og:description",
        content: "HIT News, Happy India Times and Kurukshetra — 20 lakh+ copies across India.",
      },
    ],
  }),
  component: Publications,
});

const pubs: {
  id: PublicationId;
  code: string;
  accent: string;
  badge: string;
  kicker: string;
  title: string;
  native: string;
  text: string;
  tags: string[];
  quote: string;
  print: string;
  coverage: string;
}[] = [
  {
    id: "hit-news",
    accent: "text-en",
    badge: "border-en/40 bg-en/10 text-en",
    kicker: "National English Weekly",
    title: "HIT News",
    native: "Happy India Techs News",
    text: "FG Media Group's flagship English-language weekly. Research and Development, Science and Technology, Culture, Indian Heritage, Business, Women Empowerment, Urban Development, and Investigative Journalism.",
    tags: [
      "National & International News",
      "Business & Technology",
      "Science & Research",
      "Social Affairs",
    ],
    quote: '"Hit the Truth. Every Time."',
    print: "10 Lakh+",
    coverage: "Pan India",
  },
  {
    id: "happy-india-times",
    code: "TE",
    accent: "text-te",
    badge: "border-te/40 bg-te/10 text-te",
    kicker: "National Telugu Weekly",
    title: "Happy India Times",
    native: "హ్యాపీ ఇండియా టైమ్స్",
    text: "Quality news for Telugu-speaking communities — Positivity, Progressive, Creative, Innovative and healthy information for happy living. Encourages entrepreneurship, education, research, and women empowerment.",
    tags: ["Progressive News", "Entrepreneurship", "Cultural Stories", "Community Focus"],
    quote: '"సంతోషమైన భారతానికి వార్తలు"',
    print: "5 Lakh+",
    coverage: "Andhra Pradesh & Telangana",
  },
  {
    id: "kurukshetra",
    code: "KA",
    accent: "text-ka",
    badge: "border-ka/40 bg-ka/10 text-ka",
    kicker: "National Kannada Weekly",
    title: "Kurukshetra",
    native: "ಕುರುಕ್ಷೇತ್ರ ವರದ ವ್ಯಭವ",
    text: "Empowering Kannada-speaking communities with quality news and information. Kurukshetra provides necessary advertising and promotional support to subscribers across Karnataka.",
    tags: ["Karnataka Focus", "Kannada Culture", "Regional Politics", "Local Business"],
    quote: '"ಕನ್ನಡ ನಾಡಿನ ದನಿ"',
    print: "5 Lakh+",
    coverage: "Karnataka State",
  },
];

function Publications() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="section-label">Media Portfolio</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-7xl">
          Our <span className="italic text-gold">Publications</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Three highly respected news weeklies serving readers across India in English, Telugu, and
          Kannada — combined print run of 20 lakh+ copies.
        </p>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-6 pb-24">
        {pubs.map((p) => (
          <article
            key={p.title}
            className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-[260px_1fr_260px]"
          >
            <div className="flex items-center justify-center border-border bg-background/50 p-8 lg:border-r lg:p-10">
              <PublicationLogo id={p.id} size="lg" />
            </div>

            <div className="p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full border px-3 py-1 text-[0.65rem] font-semibold tracking-widest ${p.badge}`}
                >
                  {p.code}
                </span>
                <span className="text-[0.68rem] tracking-[0.2em] text-muted-foreground uppercase">
                  {p.kicker}
                </span>
              </div>
              <h2 className="mt-5 font-serif text-4xl md:text-5xl">{p.title}</h2>
              <p className="mt-2 font-serif text-lg italic text-muted-foreground">{p.native}</p>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {p.text}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-background px-4 py-1.5 text-xs text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className={`mt-6 text-sm font-medium italic ${p.accent}`}>{p.quote}</p>
            </div>

            <div className="grid border-border lg:border-l">
              <div className="border-b border-border p-10 text-center">
                <p className="font-serif text-3xl text-gold">{p.print}</p>
                <p className="mt-2 text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                  Print Run
                </p>
              </div>
              <div className="p-10 text-center">
                <p className="text-lg">{p.coverage}</p>
                <p className="mt-2 text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                  Coverage
                </p>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="rounded-3xl border border-gold/25 bg-gold/[0.06] p-10 text-center md:p-16">
          <h2 className="font-serif text-4xl md:text-5xl">Advertise Across Our Network</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Reach 20 lakh+ readers across India simultaneously in English, Telugu, and Kannada.
            Print from Hyderabad, Mumbai, Chennai, Bengaluru, Kolkata, and New Delhi.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Advertise With Us <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://www.fgco.in"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-7 py-4 text-sm font-semibold hover:bg-accent"
            >
              Visit fgco.in <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
