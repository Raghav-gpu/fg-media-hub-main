import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brain, Globe, Newspaper, Radio, Tv, Users } from "lucide-react";
import { FgLogo } from "@/components/brand/FgLogo";
import { PublicationLogo } from "@/components/brand/PublicationLogo";
import type { PublicationId } from "@/data/brands";

export const Route = createFileRoute("/ap-media")({
  head: () => ({
    meta: [
      { title: "AP Media Application — Media Advisory Platform | FG Media Group" },
      {
        name: "description",
        content:
          "AP Media Application connects media professionals, publications and broadcast partners across India and globally — part of FG Media Group.",
      },
      { property: "og:title", content: "AP Media Application" },
      {
        property: "og:description",
        content: "Print, radio, electronic, digital, outdoor and global media advisory services.",
      },
    ],
  }),
  component: ApMedia,
});

const services = [
  {
    icon: Newspaper,
    color: "text-gold",
    title: "Print Media Advisory",
    text: "Strategic advisory for print publications — editorial direction, circulation strategy, and advertiser relations.",
  },
  {
    icon: Radio,
    color: "text-te",
    title: "Radio Media Partnerships",
    text: "Pan-India radio station tie-ups for announcement, promotion, and campaign broadcasting.",
  },
  {
    icon: Tv,
    color: "text-teaser",
    title: "Electronic Media",
    text: "National and local TV channel associations for year-long promotion and event coverage.",
  },
  {
    icon: Globe,
    color: "text-ka",
    title: "Digital Media Strategy",
    text: "Facebook, Instagram, Twitter, YouTube, LinkedIn, WhatsApp, Myjio — comprehensive digital platform partnerships.",
  },
  {
    icon: Users,
    color: "text-en",
    title: "Global Media Network",
    text: "Country-wise tie-ups with local Print and Electronic Media across African Countries, Europe, Australia, Asia, and USA.",
  },
  {
    icon: Brain,
    color: "text-gold",
    title: "Outdoor & Indoor",
    text: "Hoardings, Bus Shelters, Airports, Railway Stations, Cinema Halls, Malls, and Exhibition venues Pan India.",
  },
];

const ecosystem: { title: string; sub: string; publicationId?: PublicationId; code?: string }[] =
  [
    { title: "HIT News", sub: "English", publicationId: "hit-news" },
    { title: "Happy India Times", sub: "Telugu", publicationId: "happy-india-times" },
    { title: "Kurukshetra", sub: "Kannada", publicationId: "kurukshetra" },
    { title: "TEASER", sub: "Virtual Commerce", code: "TE" },
  ];

function ApMedia() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="section-label">Part of FG Media Group</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-6xl">
            AP Media <span className="block italic text-gold">Application</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            A comprehensive media advisory and application platform — connecting media
            professionals, publications, and broadcast partners across India and globally.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Get In Touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-12 text-center">
            <span className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl border border-border bg-background font-serif text-2xl font-bold text-gold">
              AP
            </span>
            <p className="mt-8 font-serif text-3xl">AP Media Application</p>
            <p className="mt-2 text-[0.65rem] tracking-[0.2em] text-gold uppercase">
              Part of FG Media Group
            </p>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-gold/25 bg-gold/[0.06] p-6">
            <FgLogo size="md" />
            <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs text-gold">
              Parent
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <p className="section-label">What We Do</p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl">
          Media <span className="italic text-gold">Advisory Services</span>
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-border bg-card p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-accent">
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </span>
              <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="rounded-3xl border border-border bg-surface p-10 md:p-16">
          <p className="section-label text-center">The FG Media Ecosystem</p>
          <h2 className="mt-4 text-center font-serif text-4xl md:text-5xl">
            Together, We Cover Every Platform
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystem.map((e) => (
              <div
                key={e.title}
                className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center"
              >
                {e.publicationId ? (
                  <PublicationLogo id={e.publicationId} size="sm" />
                ) : (
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-background font-serif text-sm font-bold text-gold">
                    {e.code}
                  </span>
                )}
                <p className="mt-5 text-sm font-semibold">{e.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{e.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
