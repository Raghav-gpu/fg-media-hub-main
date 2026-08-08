import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type CardVariant = "default" | "viera" | "featured" | "stat";

const cardVariantClass: Record<CardVariant, string> = {
  default: "fg-card",
  viera: "fg-card fg-card-viera",
  featured: "fg-card fg-card-featured",
  stat: "fg-card fg-card-stat",
};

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
        className={`font-serif text-4xl leading-tight md:text-5xl lg:text-6xl ${overline ? "mt-4" : ""}`}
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
