import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Car,
  ChevronRight,
  Cpu,
  MapPin,
  Radio,
  Shield,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { ContentCard, IconBadge, PageHeader, PageSection } from "@/components/site/PageLayout";

export const Route = createFileRoute("/automobiles")({
  head: () => ({
    meta: [
      { title: "Automobile Wing — FG Media Group" },
      {
        name: "description",
        content:
          "Next-generation automotive tech integration, fleet tracking, and virtual showrooms via InViGIL.",
      },
    ],
  }),
  component: Automobiles,
});

const capabilities = [
  {
    icon: ShoppingBag,
    title: "Virtual Showrooms",
    text: "Immersive InViGIL virtual spaces where buyers browse, inspect, and engage with vehicles — from any device, anywhere in the world.",
  },
  {
    icon: Truck,
    title: "Fleet Tracking",
    text: "Next-generation automotive tech integration with real-time telemetry and encrypted ledger-backed fleet management.",
  },
  {
    icon: MapPin,
    title: "Connected Mobility",
    text: "Seamless integration of automotive technology with ViERA intelligence for smarter ownership and dealer networks.",
  },
  {
    icon: Radio,
    title: "Live Commerce",
    text: "See, test, engage, and buy in real-time — direct buyer-to-dealer connections through InViGIL virtual commerce.",
  },
  {
    icon: Shield,
    title: "Trusted Transactions",
    text: "End-to-end encryption, Cyber Commando oversight, and proactive fraud prevention for every automotive transaction.",
  },
  {
    icon: Cpu,
    title: "Powered by InViGIL",
    text: "The Automobile Wing leverages InViGIL's Virtual Commerce Platform — reducing middlemen and connecting global talent and business.",
  },
];

function Automobiles() {
  return (
    <div className="animate-fade-in">
      <PageSection className="pt-10">
        <PageHeader
          icon={Car}
          overline="Special Operations"
          title={
            <>
              Automobile <span className="italic text-gold">Wing</span>
            </>
          }
          subtitle="Next-generation automotive tech integration, fleet tracking, and virtual showrooms via InViGIL — expanding the boundaries of industry through technology and innovation."
        />
      </PageSection>

      <PageSection className="pt-0">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <ContentCard key={c.title}>
              <IconBadge icon={c.icon} size="md" />
              <h3 className="mt-5 mb-3 font-serif text-xl">{c.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </ContentCard>
          ))}
        </div>

        <div className="fg-card fg-card-featured mt-12 rounded-3xl p-8 md:p-12">
          <div className="fg-card-inner grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="section-label">InViGIL Integration</p>
              <h2 className="mt-3 font-serif text-3xl">
                Drive the Future of <span className="italic text-gold">Automotive Commerce</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                Dealers, manufacturers, and buyers connect directly through InViGIL virtual
                commerce. ViERA enables intelligent matching, verification, and engagement — while
                Cyber Commandos ensure every interaction remains secure and trustworthy.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <Link
                to="/technology"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-viera px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                Discover InViGIL <ChevronRight size={16} />
              </Link>
              <Link
                to="/operations"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold transition-colors hover:border-gold/30"
              >
                All Operations
              </Link>
            </div>
          </div>
        </div>
      </PageSection>
    </div>
  );
}
