import { MapPin } from "lucide-react";
import { heroImages } from "@/data/awards";

type HeroVariant = keyof typeof heroImages;

type PageHeroProps = {
  overline: string;
  title: React.ReactNode;
  subtitle?: string;
  showEventBar?: boolean;
  variant?: HeroVariant;
  align?: "left" | "center";
  children?: React.ReactNode;
};

const variantOpacity: Record<HeroVariant, string> = {
  awards: "opacity-20",
  sponsorship: "opacity-20",
  nominate: "opacity-20",
};

export function PageHero({
  overline,
  title,
  subtitle,
  showEventBar = false,
  variant = "awards",
  align = "left",
  children,
}: PageHeroProps) {
  const isCenter = align === "center";

  return (
    <section className="relative min-h-[min(70vh,600px)] overflow-hidden border-b border-border">
      <img
        src={heroImages[variant]}
        alt=""
        aria-hidden
        width={1920}
        height={1080}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${variantOpacity[variant]}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/30 via-background/80 to-background" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(209,176,117,0.1),transparent_60%)]" />

      <div
        className={`relative mx-auto flex min-h-[min(70vh,600px)] max-w-7xl flex-col justify-center px-6 py-20 md:py-24 ${
          isCenter ? "items-center text-center" : ""
        }`}
      >
        <p className="section-label">{overline}</p>
        <h1
          className={`mt-4 font-serif text-4xl leading-[1.08] md:text-5xl lg:text-[3.25rem] ${
            isCenter ? "max-w-4xl" : "max-w-3xl"
          }`}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-5 text-base leading-relaxed text-muted-foreground md:text-lg ${
              isCenter ? "max-w-2xl" : "max-w-xl"
            }`}
          >
            {subtitle}
          </p>
        )}
        {showEventBar && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-5 py-2 text-sm text-gold">
            <MapPin className="h-4 w-4" />
            Hosted in Bengaluru, Karnataka
          </div>
        )}
        {children && (
          <div className={`mt-8 ${isCenter ? "flex justify-center" : ""}`}>{children}</div>
        )}
      </div>
    </section>
  );
}
