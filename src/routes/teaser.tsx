import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Brain,
  ExternalLink,
  Globe,
  ShoppingBag,
  Shield,
  Star,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/teaser")({
  head: () => ({
    meta: [
      { title: "TEASER® — World's First Virtual Commerce Platform" },
      {
        name: "description",
        content:
          "TEASER, built on Virtual Intelligence Technology: 10,000+ features, 195+ countries, ISO 27001 certified virtual commerce from FG Media Group.",
      },
      { property: "og:title", content: "TEASER® — Virtual Commerce Platform" },
      {
        property: "og:description",
        content: "Global Talent, Business & Entertainment Capital, built on Virtual Intelligence.",
      },
    ],
  }),
  component: Teaser,
});

const caps = [
  {
    icon: Brain,
    color: "text-teaser",
    title: "Virtual Intelligence Technology",
    text: "VIT transcends conventional AI — processing intent, context, and commerce in unified virtual environments.",
  },
  {
    icon: ShoppingBag,
    color: "text-gold",
    title: "World's First Virtual Commerce",
    text: "Immersive, intuitive, transparent buying experiences — connecting buyers and sellers directly.",
  },
  {
    icon: Zap,
    color: "text-ka",
    title: "10,000+ Features",
    text: "Combines Zoom, YouTube, WhatsApp, LinkedIn, OLX, and thousands more in a single super platform.",
  },
  {
    icon: Globe,
    color: "text-teaser",
    title: "195+ Countries",
    text: "Simultaneous global availability across Android, iOS, and Web for all platforms worldwide.",
  },
  {
    icon: Shield,
    color: "text-gold",
    title: "ISO 27001 Certified",
    text: "100% Secured platform with Cyber Security Council, end-to-end encryption and fraud prevention.",
  },
  {
    icon: Star,
    color: "text-en",
    title: "Unveiled by VP of India",
    text: "TEASER logo and features booklet unveiled by Hon'ble Vice President Shri M Venkaiah Naidu Ji.",
  },
];

const rows = [
  ["Core Engine", "Virtual Intelligence Technology", "Large Language Models"],
  ["Commerce Layer", "Native Virtual Commerce", "3rd-party integration needed"],
  ["Security", "ISO 27001 Certified, Cyber Commandos", "Standard security"],
  ["Features", "10,000+ in single app", "Single-purpose tools"],
  ["Target", "Individuals, Businesses, Farmers, Govt", "Text/query users"],
];

function Teaser() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--teaser)_22%,transparent),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
          <div className="mx-auto flex h-52 w-52 items-center justify-center rounded-2xl bg-en shadow-[var(--shadow-elegant)]">
            <span className="font-serif text-3xl font-bold tracking-widest text-white">TEASER</span>
          </div>
          <span className="mt-12 inline-flex items-center gap-2 rounded-full border border-teaser/40 bg-teaser/15 px-5 py-2 text-[0.68rem] tracking-[0.22em] text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-teaser" />
            WORLD'S FIRST VIRTUAL COMMERCE PLATFORM
          </span>
          <h1 className="mt-10 font-serif text-6xl md:text-8xl">TEASER®</h1>
          <p className="mt-6 font-serif text-2xl italic text-teaser md:text-3xl">
            Global Talent, Business & Entertainment Capital
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Built on Virtual Intelligence Technology — a paradigm-shifting platform that goes many
            times beyond conventional AI, redefining commerce and human interaction.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://teaser.live"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-teaser px-7 py-4 text-sm font-semibold text-foreground hover:opacity-90"
            >
              Visit teaser.live <ExternalLink className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-7 py-4 text-sm font-semibold hover:bg-accent"
            >
              Request Early Access <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-12 font-serif text-lg italic text-muted-foreground">
            "Everyone should have a goal in life — To reach the goal, you need a Teaser"
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="section-label">Platform Capabilities</p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl">
          Why <span className="italic text-teaser">TEASER</span> is Different
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caps.map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-accent">
                <c.icon className={`h-5 w-5 ${c.color}`} />
              </span>
              <h3 className="mt-6 text-lg font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 lg:grid-cols-2">
        <div className="rounded-3xl border border-teaser/30 bg-teaser/10 p-10">
          <p className="text-[0.68rem] tracking-[0.22em] text-teaser uppercase">IPS Program</p>
          <h3 className="mt-4 font-serif text-3xl">Innovations for Progress of the Society</h3>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Teaser Cyber Commandos — preventing fraud, empowering farmers, supporting businesses,
            and building digital communities across India.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {["Cyber Security", "Farmer Empowerment", "Digital Commerce", "Community Building"].map(
              (t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-background/40 px-4 py-1.5 text-xs text-muted-foreground"
                >
                  {t}
                </span>
              ),
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-10">
          <p className="section-label">Certifications</p>
          <h3 className="mt-4 font-serif text-3xl">Legally Protected & Government Recognised</h3>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Supported by Startup India, Government of India and Karnataka. Multiple Trade Mark
            registrations. Certificate of Incorporation from Ministry of Corporate Affairs.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {["Startup India", "ISO 27001", "Trademark Registered", "100% Secured"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs text-gold"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <h2 className="font-serif text-4xl md:text-5xl">
          VIT vs. <span className="italic text-muted-foreground">Conventional AI</span>
        </h2>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                <th className="px-6 py-5 font-medium">Aspect</th>
                <th className="px-6 py-5 font-medium text-gold">TEASER / VIT</th>
                <th className="px-6 py-5 font-medium">Conventional AI</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([a, b, c]) => (
                <tr key={a} className="border-b border-border last:border-0">
                  <td className="px-6 py-5 text-muted-foreground">{a}</td>
                  <td className="px-6 py-5 text-foreground">{b}</td>
                  <td className="px-6 py-5 text-muted-foreground">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
