import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Brain,
  ExternalLink,
  Globe,
  Shield,
  ShoppingBag,
  Star,
  Zap,
} from "lucide-react";
import { ContentCard, IconBadge, PageHeader, PageSection } from "@/components/site/PageLayout";

export const Route = createFileRoute("/viera")({
  head: () => ({
    meta: [
      { title: "ViERA — Virtual Intelligence Enabled Real Actor | FG Media" },
      {
        name: "description",
        content:
          "ViERA powers InViGIL — 10,000+ features, 195+ countries, ISO 27001 certified virtual intelligence.",
      },
    ],
  }),
  component: Viera,
});

const caps = [
  {
    icon: Brain,
    color: "text-viera",
    title: "Virtual Intelligence Technology",
    text: "ViERA transcends conventional AI — processing intent, context, and commerce in unified virtual environments.",
  },
  {
    icon: ShoppingBag,
    color: "text-gold",
    title: "Powers InViGIL Commerce",
    text: "The intelligence engine behind the world's first Virtual Commerce Platform — connecting buyers and sellers directly.",
  },
  {
    icon: Zap,
    color: "text-ka",
    title: "10,000+ Features",
    text: "Combines Zoom, YouTube, WhatsApp, LinkedIn, OLX, and thousands more in a single super platform.",
  },
  {
    icon: Globe,
    color: "text-viera",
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
    text: "Logo and features booklet unveiled by Hon'ble Vice President Shri M Venkaiah Naidu Ji.",
  },
];

const rows = [
  ["Core Engine", "ViERA Virtual Intelligence", "Large Language Models"],
  ["Commerce Layer", "Native Virtual Commerce via InViGIL", "3rd-party integration needed"],
  ["Security", "ISO 27001 Certified, Cyber Commandos", "Standard security"],
  ["Features", "10,000+ in single app", "Single-purpose tools"],
  ["Target", "Individuals, Businesses, Farmers, Govt", "Text/query users"],
];

function Viera() {
  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden pt-10 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--viera)_18%,transparent),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="relative mx-auto flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border border-viera/30 bg-card shadow-[var(--shadow-elegant)] md:h-52 md:w-52">
            <div className="absolute inset-0 animate-[spin_60s_linear_infinite] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            <div className="relative z-10 text-center">
              <Activity className="mx-auto mb-3 h-14 w-14 text-viera" />
              <span className="text-2xl font-black tracking-widest">ViERA</span>
            </div>
          </div>

          <span className="mt-10 inline-flex items-center gap-2 rounded-full border border-viera/40 bg-viera/15 px-5 py-2 text-[0.68rem] tracking-[0.22em]">
            <span className="h-1.5 w-1.5 rounded-full bg-viera" />
            VIRTUAL INTELLIGENCE ENABLED REAL ACTOR
          </span>

          <h1 className="mt-8 font-serif text-6xl md:text-8xl">ViERA</h1>
          <p className="mt-6 font-serif text-2xl italic text-viera md:text-3xl">
            Global Talent, Business & Entertainment Capital
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Built on Virtual Intelligence Technology — a paradigm-shifting platform that goes many
            times beyond conventional AI, redefining commerce and human interaction through InViGIL.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/technology"
              className="inline-flex items-center gap-2 rounded-xl bg-viera px-7 py-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Discover InViGIL <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://teaser.live"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-7 py-4 text-sm font-semibold transition-colors hover:border-gold/30"
            >
              Visit teaser.live <ExternalLink className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-7 py-4 text-sm font-semibold transition-colors hover:border-gold/30"
            >
              Request Early Access
            </Link>
          </div>

          <p className="mt-12 font-serif text-lg italic text-muted-foreground">
            "Everyone should have a goal in life — To reach the goal, you need ViERA"
          </p>
        </div>
      </section>

      <PageSection>
        <p className="section-label">Platform Capabilities</p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl">
          Why <span className="italic text-viera">ViERA</span> is Different
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caps.map((c) => (
            <ContentCard key={c.title} variant="viera">
              <IconBadge icon={c.icon} className={c.color} variant="viera" size="md" />
              <h3 className="mt-6 text-lg font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </ContentCard>
          ))}
        </div>
      </PageSection>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 lg:grid-cols-2">
        <div className="fg-card fg-card-viera rounded-3xl p-10">
          <div className="fg-card-inner">
          <p className="text-[0.68rem] tracking-[0.22em] text-viera uppercase">IPS Program</p>
          <h3 className="mt-4 font-serif text-3xl">Innovations for Progress of the Society</h3>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            ViERA Cyber Commandos — preventing fraud, empowering farmers, supporting businesses,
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
        </div>

        <div className="fg-card rounded-3xl p-10">
          <div className="fg-card-inner">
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
        </div>
      </section>

      <PageSection className="pt-0 pb-28">
        <h2 className="font-serif text-4xl md:text-5xl">
          ViERA vs. <span className="italic text-muted-foreground">Conventional AI</span>
        </h2>
        <div className="mt-10 overflow-x-auto fg-card rounded-2xl">
          <div className="fg-card-inner">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                <th className="px-6 py-5 font-medium">Aspect</th>
                <th className="px-6 py-5 font-medium text-gold">ViERA / InViGIL</th>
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
        </div>
      </PageSection>
    </div>
  );
}
