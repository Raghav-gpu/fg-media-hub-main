import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";
import { NominationWizard } from "@/components/awards/NominationWizard";
import { PageHero } from "@/components/awards/PageHero";
import { NOMINATION_CONTACT } from "@/data/awards";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/nominate")({
  head: () => ({
    meta: [
      { title: "Official Nomination Portal — HIT ViERA Awards 2026" },
      {
        name: "description",
        content:
          "Submit your nomination for the HIT ViERA National Awards 2026. Official portal by FG Media Group.",
      },
      { property: "og:title", content: "HIT Awards Nomination Portal" },
      {
        property: "og:description",
        content: "HIT Awards & Special Edition — Official Nomination Portal by FG Media Group.",
      },
    ],
  }),
  component: Nominate,
});

function Nominate() {
  return (
    <>
      <Toaster />
      <PageHero
        variant="nominate"
        overline="Official Portal"
        title={
          <>
            HIT Awards <span className="italic text-gold">Nomination Portal</span>
          </>
        }
        subtitle="Recommend individuals, companies, startups, and projects with remarkable achievements for the esteemed HIT Awards."
      >
        <div className="flex flex-wrap gap-2">
          {NOMINATION_CONTACT.emails.map((email) => (
            <a
              key={email}
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-4 py-2 text-xs text-muted-foreground backdrop-blur-sm transition-colors hover:border-gold/30 hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5 text-gold" />
              {email}
            </a>
          ))}
          <a
            href={NOMINATION_CONTACT.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-4 py-2 text-xs text-muted-foreground backdrop-blur-sm transition-colors hover:border-gold/30 hover:text-foreground"
          >
            <MessageCircle className="h-3.5 w-3.5 text-gold" />
            WhatsApp {NOMINATION_CONTACT.whatsapp}
          </a>
        </div>
      </PageHero>

      <section className="mx-auto max-w-3xl px-6 pb-28 pt-4">
        <NominationWizard />
      </section>
    </>
  );
}
