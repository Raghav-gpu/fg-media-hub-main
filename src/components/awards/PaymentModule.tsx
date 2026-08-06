import { paymentDetails, sponsorshipTiers, type SponsorshipTierId } from "@/data/awards";
import { CreditCard } from "lucide-react";
import { toast } from "sonner";

type PaymentModuleProps = {
  selectedTier: SponsorshipTierId | null;
};

export function PaymentModule({ selectedTier }: PaymentModuleProps) {
  const tier = sponsorshipTiers.find((t) => t.id === selectedTier);

  return (
    <div className="rounded-3xl border border-border bg-surface p-8 md:p-12">
      <p className="section-label">Online Reservation & Payment</p>
      <h2 className="mt-4 font-serif text-3xl">Secure Your Sponsorship</h2>

      <div className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
        <p>
          Spots are awarded on a strict{" "}
          <strong className="text-foreground">first-come, first-served</strong> basis due to the
          unprecedented scale and prestige of the HIT ViERA National Awards 2026.
        </p>
        <p>
          A minimum advance payment of{" "}
          <strong className="text-foreground">{paymentDetails.advancePercent}</strong> of the total
          sponsorship value is required to lock in your slot. The remaining{" "}
          {paymentDetails.advancePercent} must be cleared{" "}
          <strong className="text-foreground">{paymentDetails.balanceDueDays} days prior</strong> to
          the grand event.
        </p>
        <p>
          GST of <strong className="text-foreground">{paymentDetails.gstRate}</strong> is applicable
          on all sponsorship amounts.
        </p>
      </div>

      {tier && (
        <div className="mt-6 rounded-2xl border border-gold/25 bg-gold/[0.06] p-5">
          <p className="text-sm font-semibold">Selected Tier: {tier.name}</p>
          <p className="mt-1 text-2xl font-serif text-gold">{tier.investment}</p>
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h3 className="text-sm font-semibold">Bank Transfer Details</h3>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Account Name</dt>
            <dd className="text-right">{paymentDetails.accountName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Bank</dt>
            <dd className="text-right">{paymentDetails.bankName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Account Number</dt>
            <dd className="text-right">{paymentDetails.accountNumber}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">IFSC Code</dt>
            <dd className="text-right">{paymentDetails.ifscCode}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">GST No.</dt>
            <dd className="text-right">{paymentDetails.gst}</dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        disabled={!selectedTier}
        onClick={() => toast.info("Payment gateway coming soon. Please use bank transfer for now.")}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-7 py-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CreditCard className="h-4 w-4" />
        Reserve via Payment Gateway
      </button>
    </div>
  );
}
