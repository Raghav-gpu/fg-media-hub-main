import { FeatureGrid } from "@/components/awards/FeatureGrid";
import { SectionHeader } from "@/components/awards/SectionHeader";
import { INVIGIL_INTRO, invigilPillars } from "@/data/awards";

type InvigilSectionProps = {
  className?: string;
  centered?: boolean;
};

export function InvigilSection({ className = "", centered = false }: InvigilSectionProps) {
  return (
    <div className={className}>
      <SectionHeader
        overline="InViGIL Application"
        title={
          <>
            Intelligence Beyond <span className="italic text-gold">Vision</span>
          </>
        }
        description={INVIGIL_INTRO}
        className={centered ? "mx-auto text-center" : undefined}
      />

      <div className={`mt-6 flex flex-wrap gap-2 ${centered ? "justify-center" : ""}`}>
        {invigilPillars.map((pillar) => (
          <span
            key={pillar}
            className="rounded-full border border-gold/25 bg-gold/[0.06] px-4 py-1.5 text-xs font-medium tracking-wide text-gold"
          >
            {pillar}
          </span>
        ))}
      </div>

      <div className="mt-10">
        <FeatureGrid />
      </div>
    </div>
  );
}
