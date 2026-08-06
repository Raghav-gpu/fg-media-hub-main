import { fgBrand } from "@/data/brands";

type FgLogoProps = {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
};

const sizes = {
  sm: { img: "h-8", wrap: "gap-2" },
  md: { img: "h-10", wrap: "gap-3" },
  lg: { img: "h-12", wrap: "gap-3" },
};

export function FgLogo({ size = "md", showText = true, className = "" }: FgLogoProps) {
  const s = sizes[size];

  return (
    <span className={`flex items-center ${s.wrap} ${className}`}>
      <img
        src={fgBrand.logo}
        alt={fgBrand.logoAlt}
        className={`${s.img} w-auto object-contain`}
      />
      {showText && (
        <span className="leading-tight">
          <span className="block text-sm font-semibold tracking-tight">{fgBrand.name}</span>
          <span className="block text-[0.6rem] tracking-[0.22em] text-muted-foreground">
            {fgBrand.tagline}
          </span>
        </span>
      )}
    </span>
  );
}
