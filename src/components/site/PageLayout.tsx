import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import heroOffice from "@/assets/hero_office.jpg";
import { MapPin } from "lucide-react";

export type CardVariant = "default" | "viera" | "featured" | "stat";
export type HeroTone = "gold" | "viera";
export type HeroSize = "standard" | "large" | "compact";

const cardVariantClass: Record<CardVariant, string> = {
  default: "fg-card",
  viera: "fg-card fg-card-viera",
  featured: "fg-card fg-card-featured",
  stat: "fg-card fg-card-stat",
};

const heroToneGlow: Record<HeroTone, string> = {
  gold: "bg-[radial-gradient(ellipse_at_50%_0%,rgba(209,176,117,0.12),transparent_60%)]",
  viera: "bg-[radial-gradient(ellipse_at_50%_0%,rgba(59,130,246,0.14),transparent_60%)]",
};

const heroToneBlur: Record<HeroTone, string> = {
  gold: "bg-gold/5",
  viera: "bg-viera/8",
};

const heroSizeClass: Record<HeroSize, { section: string; inner: string }> = {
  standard: {
    section: "min-h-[min(58vh,540px)]",
    inner: "min-h-[min(58vh,540px)] py-20 md:py-24",
  },
  large: {
    section: "min-h-[min(70vh,600px)]",
    inner: "min-h-[min(70vh,600px)] py-20 md:py-24",
  },
  compact: {
    section: "",
    inner: "py-10 md:py-14 lg:py-16",
  },
};

const heroTitleClass: Record<HeroSize, string> = {
  standard: "fg-hero-title text-4xl md:text-5xl lg:text-6xl",
  large: "fg-hero-title text-5xl md:text-6xl lg:text-7xl",
  compact: "fg-hero-title text-4xl md:text-5xl lg:text-6xl",
};

export function HeroAccent({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`fg-hero-accent ${className}`}>{children}</span>;
}

export function HeroBackdrop({
  image = heroOffice,
  imageOpacity = "opacity-20",
  tone = "gold",
  showPattern = true,
  showBlur = true,
}: {
  image?: string;
  imageOpacity?: string;
  tone?: HeroTone;
  showPattern?: boolean;
  showBlur?: boolean;
}) {
  return (
    <>
      <img
        src={image}
        alt=""
        aria-hidden
        width={1920}
        height={1080}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${imageOpacity}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/30 via-background/80 to-background" />
      {showPattern && <div className="pointer-events-none absolute inset-0 fg-hero-pattern" />}
      <div className={`pointer-events-none absolute inset-0 ${heroToneGlow[tone]}`} />
      {showBlur && (
        <div
          className={`pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px] ${heroToneBlur[tone]}`}
        />
      )}
    </>
  );
}

export function SitePageHero({
  overline,
  title,
  subtitle,
  image = heroOffice,
  imageOpacity = "opacity-20",
  tone = "gold",
  align = "center",
  size = "standard",
  leading,
  badge,
  showEventBar = false,
  showPattern = true,
  className = "",
  children,
}: {
  overline?: string;
  title?: ReactNode;
  subtitle?: string;
  image?: string;
  imageOpacity?: string;
  tone?: HeroTone;
  align?: "left" | "center";
  size?: HeroSize;
  leading?: ReactNode;
  badge?: ReactNode;
  showEventBar?: boolean;
  showPattern?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const isCenter = align === "center";
  const sizeStyles = heroSizeClass[size];

  return (
    <section
      className={`relative overflow-hidden border-b border-border ${sizeStyles.section} ${className}`}
    >
      <HeroBackdrop
        image={image}
        imageOpacity={imageOpacity}
        tone={tone}
        showPattern={showPattern}
        showBlur={size !== "compact"}
      />

      <div
        className={`relative mx-auto flex max-w-7xl flex-col justify-center px-6 ${sizeStyles.inner} ${
          isCenter ? "items-center text-center" : ""
        }`}
      >
        {leading}
        {badge}
        {overline && <p className="section-label">{overline}</p>}
        {title && (
          <h1
            className={`${heroTitleClass[size]} ${overline ? "mt-4" : ""} ${
              isCenter ? "max-w-4xl" : "max-w-3xl"
            }`}
          >
            {title}
          </h1>
        )}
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
          <div className={`mt-8 ${isCenter ? "flex flex-wrap justify-center gap-4" : ""}`}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionTitle({
  overline,
  title,
  description,
  centered = true,
  className = "",
}: {
  overline?: string;
  title: ReactNode;
  description?: string;
  centered?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-14 md:mb-16 ${centered ? "text-center" : ""} ${className}`}>
      {overline && <p className="section-label">{overline}</p>}
      <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl">{title}</h2>
      <div
        className={`mt-4 h-1 w-24 rounded-full bg-gold ${centered ? "mx-auto" : ""}`}
      />
      {description && (
        <p
          className={`mt-5 text-sm leading-relaxed text-muted-foreground md:text-base ${
            centered ? "mx-auto max-w-3xl" : "max-w-3xl"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function PageSection({
  children,
  className = "",
  border = false,
}: {
  children: ReactNode;
  className?: string;
  border?: boolean;
}) {
  return (
    <section
      className={`mx-auto max-w-7xl px-6 py-20 md:py-24 ${border ? "border-y border-border" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

export function PageHeader({
  icon: Icon,
  iconClass = "text-gold",
  overline,
  title,
  subtitle,
  centered = true,
  children,
}: {
  icon?: LucideIcon;
  iconClass?: string;
  overline?: string;
  title: ReactNode;
  subtitle?: string;
  centered?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`mb-14 md:mb-16 ${centered ? "text-center" : ""}`}>
      {overline && <p className="section-label">{overline}</p>}
      {Icon && (
        <Icon
          className={`mx-auto mb-6 h-16 w-16 drop-shadow-[0_0_20px_rgba(209,176,117,0.3)] ${centered ? "" : "mb-4"} ${iconClass}`}
        />
      )}
      <h1
        className={`text-4xl leading-tight md:text-5xl lg:text-6xl ${overline ? "mt-4" : ""}`}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed text-muted-foreground md:text-lg ${centered ? "mx-auto max-w-3xl" : "max-w-3xl"}`}
        >
          {subtitle}
        </p>
      )}
      {children && <div className={`mt-8 ${centered ? "flex justify-center" : ""}`}>{children}</div>}
    </div>
  );
}

export function ContentCard({
  children,
  className = "",
  hover = true,
  variant = "default",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  variant?: CardVariant;
  as?: "div" | "article";
}) {
  return (
    <Tag
      className={`rounded-2xl p-6 md:p-8 ${cardVariantClass[variant]} ${hover ? "fg-card-interactive" : ""} ${className}`}
    >
      <div className="fg-card-inner">{children}</div>
    </Tag>
  );
}

export function IconBadge({
  icon: Icon,
  className = "text-gold",
  size = "md",
  variant = "default",
}: {
  icon: LucideIcon;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "viera";
}) {
  const sizeClass =
    size === "sm" ? "h-10 w-10 rounded-lg" : size === "lg" ? "h-16 w-16 rounded-xl" : "h-12 w-12 rounded-xl";
  const iconSize = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-8 w-8" : "h-5 w-5";

  return (
    <span
      className={`fg-icon-badge ${variant === "viera" ? "fg-icon-badge-viera" : ""} ${sizeClass}`}
    >
      <Icon className={`${iconSize} ${className}`} />
    </span>
  );
}

/** Card shell for link-wrapped cards (ecosystem, operations, etc.) */
export function cardLinkClass(variant: CardVariant = "default") {
  return `block rounded-2xl p-6 md:p-8 ${cardVariantClass[variant]} fg-card-interactive`;
}
