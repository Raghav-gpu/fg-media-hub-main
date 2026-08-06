import { createFileRoute } from "@tanstack/react-router";
import { AwardTierComparison } from "@/components/awards/AwardTierComparison";
import { CtaRow } from "@/components/awards/CtaRow";
import { ExcellenceMarquee } from "@/components/awards/ExcellenceMarquee";
import { FeatureGrid } from "@/components/awards/FeatureGrid";
import { InfluencerBlock } from "@/components/awards/InfluencerBlock";
import { PageHero } from "@/components/awards/PageHero";
import { ProcessTimeline } from "@/components/awards/ProcessTimeline";
import { SectionHeader } from "@/components/awards/SectionHeader";
import { AWARDS_TAGLINE, INVIGIL_INTRO } from "@/data/awards";

export const Route = createFileRoute("/awards")({
  head: () => ({
    meta: [
      { title: "HIT ViERA National Awards 2026 — FG Media Group" },
      {
        name: "description",
        content:
          "HIT ViERA National Awards 2026 & InViGIL Global Launch Event in Bengaluru. Recognising excellence across India.",
      },
      { property: "og:title", content: "HIT ViERA National Awards 2026" },
      { property: "og:description", content: AWARDS_TAGLINE },
    ],
  }),
  component: Awards,
});

function Awards() {
  return (
    <>
      <PageHero
        variant="awards"
        align="center"
        overline="HIT ViERA National Awards 2026"
        title={
          <>
            Recognising Excellence. <span className="italic text-gold">Celebrating Vision.</span>
          </>
        }
        subtitle="HIT ViERA National Awards 2026 & InViGIL Global Launch Event — Bengaluru, Karnataka."
        showEventBar
      >
        <CtaRow
          primary={{ to: "/nominate", label: "Submit Nomination" }}
          secondary={{ to: "/sponsorship", label: "Sponsorship Tiers" }}
          className="justify-center"
        />
      </PageHero>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <SectionHeader
          overline="InViGIL Global Launch"
          title={
            <>
              The Future of <span className="italic text-gold">Media & Commerce</span>
            </>
          }
          description={INVIGIL_INTRO}
        />
        <div className="mt-10">
          <FeatureGrid />
        </div>
      </section>

      <section className="border-y border-border bg-surface/50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            overline="Signature Awards"
            title={
              <>
                Awards <span className="italic text-gold">Hierarchy</span>
              </>
            }
            description="Three tiers of national recognition — compare benefits and nominate for the honour that fits your achievement."
            className="mx-auto text-center"
          />
          <div className="mt-12 lg:mt-14">
            <AwardTierComparison />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <SectionHeader
          overline="Excellence Awards"
          title={
            <>
              30 Categories of <span className="italic text-gold">Excellence</span>
            </>
          }
          className="mx-auto max-w-7xl px-6 text-center"
        />
        <div className="mt-10">
          <ExcellenceMarquee />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <InfluencerBlock />
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:pb-24">
        <SectionHeader
          overline="Selection Process"
          title={
            <>
              Transparent <span className="italic text-gold">Evaluation</span>
            </>
          }
        />
        <div className="mt-10">
          <ProcessTimeline />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/[0.08] to-transparent p-10 text-center md:p-14">
          <h2 className="font-serif text-3xl md:text-4xl">Nominate. Inspire. Lead.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Join exceptional leaders and changemakers shaping the future of India.
          </p>
          <CtaRow
            primary={{ to: "/nominate", label: "Submit Nomination" }}
            secondary={{ to: "/sponsorship", label: "View Sponsorship" }}
            className="mt-8 justify-center"
          />
        </div>
      </section>
    </>
  );
}
