import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Newspaper, Trophy } from "lucide-react";
import heroOffice from "@/assets/hero_office.jpg";
import { PublicationLogo } from "@/components/brand/PublicationLogo";
import type { PublicationId } from "@/data/brands";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FG Media Group — Multilingual Journalism & Virtual Commerce" },
      {
        name: "description",
        content:
          "Three national news weeklies and TEASER, the world's first Virtual Commerce Platform — FG Media Group, Bengaluru, India.",
      },
      { property: "og:title", content: "FG Media Group — Media · Technology · India" },
      {
        property: "og:description",
        content:
          "Trusted multilingual journalism meets the world's first Virtual Commerce Platform.",
      },
    ],
  }),
  component: Index,
});

const marquee = [
  "HIT NEWS",
  "HAPPY INDIA TIMES",
  "KURUKSHETRA",
  "TEASER PLATFORM",
  "AP MEDIA APPLICATION",
  "VIRTUAL INTELLIGENCE",
  "FG MEDIA GROUP",
  "NATIONAL ENGLISH WEEKLY",
  "TELUGU NEWS WEEKLY",
  "KANNADA NEWS WEEKLY",
];

const stats = [
  ["3", "News Publications"],
  ["5+", "Ventures"],
  ["10K+", "Features in TEASER"],
  ["195+", "Countries"],
];

const ventures: {
  tag: string;
  tagClass: string;
  title: string;
  subtitle: string;
  text: string;
  to: "/publications" | "/teaser" | "/ap-media";
  publicationId?: PublicationId;
}[] = [
  {
    tag: "EN",
    tagClass: "border-en/40 bg-en/10 text-en",
    title: "HIT News",
    subtitle: "National English Weekly",
    text: "Comprehensive national coverage — politics, technology, business, culture, and investigative journalism.",
    to: "/publications",
    publicationId: "hit-news",
  },
  {
    tag: "TE",
    tagClass: "border-te/40 bg-te/10 text-te",
    title: "Happy India Times",
    subtitle: "National Telugu Weekly",
    text: "Quality news for Telugu-speaking communities — progress, innovation, and human interest stories.",
    to: "/publications",
    publicationId: "happy-india-times",
  },
  {
    tag: "KA",
    tagClass: "border-ka/40 bg-ka/10 text-ka",
    title: "Kurukshetra",
    subtitle: "National Kannada Weekly",
    text: "Empowering Kannada-speaking audiences with quality news and promotional support.",
    to: "/publications",
    publicationId: "kurukshetra",
  },
  {
    tag: "VIT",
    tagClass: "border-teaser/50 bg-teaser/15 text-teaser",
    title: "TEASER",
    subtitle: "Virtual Commerce Platform",
    text: "World's First Virtual Commerce Platform — built on Virtual Intelligence Technology beyond conventional AI.",
    to: "/teaser",
  },
  {
    tag: "AP",
    tagClass: "border-gold/40 bg-gold/10 text-gold",
    title: "AP Media Application",
    subtitle: "Media Advisory Platform",
    text: "Comprehensive media advisory and application platform connecting media professionals across India.",
    to: "/ap-media",
  },
];

function Index() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden">
        <img
          src={heroOffice}
          alt="FG Media Group corporate office"
          width={1920}
          height={1080}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
        <div className="relative mx-auto w-full max-w-4xl px-6 py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-5 py-2 text-[0.68rem] tracking-[0.22em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            MEDIA · TECHNOLOGY · INDIA
          </span>
          <h1 className="mt-10 font-serif text-6xl leading-[0.95] sm:text-7xl md:text-8xl">
            FG Media
            <span className="mt-2 block italic text-gold">Group</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Trusted multilingual journalism meets the world's first Virtual Commerce Platform —
            pioneering the future of media and technology from Bengaluru, India.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/publications"
              className="inline-flex items-center gap-3 rounded-xl bg-gold px-7 py-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Newspaper className="h-4 w-4" /> Our Publications <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/teaser"
              className="inline-flex items-center gap-3 rounded-xl border border-teaser/40 bg-teaser/20 px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-teaser/30"
            >
              Discover TEASER
            </Link>
            <Link
              to="/awards"
              className="inline-flex items-center gap-3 rounded-xl border border-gold/40 bg-gold/10 px-7 py-4 text-sm font-semibold text-gold transition-colors hover:bg-gold/20"
            >
              <Trophy className="h-4 w-4" /> HIT ViERA Awards 2026
            </Link>
          </div>
          <div className="mt-20 flex flex-col items-center gap-2 text-[0.6rem] tracking-[0.3em] text-muted-foreground">
            SCROLL
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-surface py-6">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
          {[...marquee, ...marquee].map((m, i) => (
            <span
              key={i}
              className="text-xs tracking-[0.25em] text-muted-foreground"
            >
              · {m}
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([n, l]) => (
            <div
              key={l}
              className="rounded-2xl border border-border bg-card px-8 py-12 text-center"
            >
              <p className="font-serif text-5xl text-gold">{n}</p>
              <p className="mt-3 text-[0.68rem] tracking-[0.2em] text-muted-foreground uppercase">
                {l}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <p className="section-label">Our Portfolio</p>
        <h2 className="mt-4 font-serif text-5xl md:text-6xl">
          Ventures & <span className="italic text-gold">Platforms</span>
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ventures.map((v) => (
            <article
              key={v.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-8 transition-colors hover:border-gold/30"
            >
              {v.publicationId && (
                <div className="mb-6 flex h-14 items-center">
                  <PublicationLogo id={v.publicationId} size="sm" />
                </div>
              )}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">{v.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{v.subtitle}</p>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-[0.65rem] font-semibold tracking-widest ${v.tagClass}`}
                >
                  {v.tag}
                </span>
              </div>
              <p className="mt-6 flex-1 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              <Link
                to={v.to}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline"
              >
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-12 rounded-3xl border border-border bg-surface p-10 md:grid-cols-2 md:p-16">
          <div>
            <div className="flex flex-wrap gap-3 text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
              <span className="rounded-full border border-border px-4 py-1.5">Est. 14 Jan 2020</span>
              <span className="rounded-full border border-border px-4 py-1.5">
                Bengaluru, Karnataka
              </span>
            </div>
            <p className="section-label mt-8">Who We Are</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Where Journalism <span className="italic text-gold">Meets Innovation</span>
            </h2>
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
            <p>
              Founded by Mr. Ramesh Babu Pasupuleti — a professional with a dual background in Media
              and Information Technology — FG Media Group bridges the worlds of trusted journalism
              and frontier technology.
            </p>
            <p>
              From three respected news weeklies reaching millions of readers across India, to
              pioneering TEASER — the world's first Virtual Commerce Platform — we build solutions
              that are safe, user-friendly, and meaningful.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline"
            >
              Our full story <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="rounded-3xl border border-gold/25 bg-gold/[0.06] p-10 text-center md:p-16">
          <h2 className="font-serif text-4xl md:text-5xl">Partner With FG Media Group</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Advertise across our print, digital, and virtual commerce network — reaching engaged
            readers and users across India and the globe.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Get In Touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
