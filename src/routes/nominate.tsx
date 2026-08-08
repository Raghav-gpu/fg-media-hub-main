import { createFileRoute, Link } from "@tanstack/react-router";
import { NominateBrief } from "@/components/awards/NominateBrief";
import { NominationWizard } from "@/components/awards/NominationWizard";
import { heroImages } from "@/data/awards";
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
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={heroImages.nominate}
          alt=""
          aria-hidden
          width={1920}
          height={1080}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/90 to-background" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:py-16">
          <Link
            to="/awards"
            className="mb-8 flex items-center text-sm font-medium text-amber-500 hover:underline"
          >
            ← Back to Awards
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.38fr)] lg:gap-10 xl:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] xl:gap-14">
            <div className="lg:max-w-md">
              <NominateBrief />
            </div>

            <div className="lg:pl-2 xl:pl-6">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <NominationWizard />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
