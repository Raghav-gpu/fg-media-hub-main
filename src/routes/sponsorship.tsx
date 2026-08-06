import { createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { PageHero } from "@/components/awards/PageHero";
import { PaymentModule } from "@/components/awards/PaymentModule";
import { SectionHeader } from "@/components/awards/SectionHeader";
import { SponsorshipTierCard } from "@/components/awards/SponsorshipTierCard";
import { fieldClass, labelClass } from "@/components/awards/form-styles";
import { FeatureGrid } from "@/components/awards/FeatureGrid";
import {
  INVIGIL_INTRO,
  mediaReachHighlights,
  sponsorshipTiers,
  type SponsorshipTierId,
} from "@/data/awards";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/sponsorship")({
  head: () => ({
    meta: [
      { title: "Sponsorship Proposal — HIT ViERA Awards 2026" },
      {
        name: "description",
        content:
          "Exclusive sponsorship invitation for HIT ViERA National Awards 2026 & InViGIL Global Launch Event.",
      },
      { property: "og:title", content: "HIT ViERA Awards 2026 Sponsorship" },
      {
        property: "og:description",
        content: "An exclusive invitation to align with global excellence.",
      },
    ],
  }),
  component: Sponsorship,
});

function Sponsorship() {
  const [selectedTier, setSelectedTier] = useState<SponsorshipTierId | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function onInquirySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedTier) {
      toast.error("Please select a sponsorship tier first.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Inquiry submitted. Our team will contact you shortly.");
      (e.target as HTMLFormElement).reset();
    }, 600);
  }

  return (
    <>
      <Toaster />
      <PageHero
        variant="sponsorship"
        align="center"
        overline="Sponsorship Proposal"
        title={
          <>
            Align with <span className="italic text-gold">Global Excellence</span>
          </>
        }
        subtitle="Partner with the HIT ViERA National Awards 2026 and the official global launch of InViGIL."
      />

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <SectionHeader
          overline="Media Reach"
          title={
            <>
              Owning the <span className="italic text-gold">Narrative</span>
            </>
          }
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {mediaReachHighlights.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-gold/25 md:p-7"
            >
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            overline="Sponsorship Tiers"
            title={
              <>
                Choose Your <span className="italic text-gold">Partnership Level</span>
              </>
            }
            description="Select a tier below to reserve your position. Spots are limited and awarded first-come, first-served."
            className="mx-auto text-center"
          />
          <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {sponsorshipTiers.map((tier) => (
              <SponsorshipTierCard
                key={tier.id}
                tier={tier}
                selected={selectedTier === tier.id}
                onSelect={setSelectedTier}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <SectionHeader
          overline="Discover InViGIL"
          title={
            <>
              Intelligence Beyond <span className="italic text-gold">Vision</span>
            </>
          }
          description={INVIGIL_INTRO}
        />
        <div className="mt-10">
          <FeatureGrid />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <PaymentModule selectedTier={selectedTier} />

          <form
            onSubmit={onInquirySubmit}
            className="rounded-2xl border border-border bg-card p-8 md:p-10"
          >
            <p className="section-label">Express Interest</p>
            <h2 className="mt-3 font-serif text-2xl md:text-3xl">Reserve Your Spot</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Our team will reach out to confirm your sponsorship tier.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label className={labelClass} htmlFor="company">
                  Company Name <span className="text-gold">*</span>
                </label>
                <input id="company" name="company" required className={fieldClass} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="contactName">
                    Contact Person <span className="text-gold">*</span>
                  </label>
                  <input id="contactName" name="contactName" required className={fieldClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="contactPhone">
                    Phone <span className="text-gold">*</span>
                  </label>
                  <input id="contactPhone" name="contactPhone" required className={fieldClass} />
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="contactEmail">
                  Email <span className="text-gold">*</span>
                </label>
                <input
                  id="contactEmail"
                  name="contactEmail"
                  type="email"
                  required
                  className={fieldClass}
                />
              </div>
              {selectedTier && (
                <div className="rounded-xl border border-gold/25 bg-gold/[0.06] px-4 py-3 text-sm">
                  Selected:{" "}
                  <strong>{sponsorshipTiers.find((t) => t.id === selectedTier)?.name}</strong>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Submitting..." : "Submit Inquiry"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
