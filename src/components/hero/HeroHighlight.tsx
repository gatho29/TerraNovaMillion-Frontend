import Link from "next/link";
import { formatCurrency } from "@/lib/utils/formatters";

export interface HeroHighlightProps {
  href?: string;
  label?: string;
  description?: string;
  price?: number | null;
  className?: string;
}

export default function HeroHighlight({
  href,
  description = "Colección TerraNova",
  price,
  className = "",
}: HeroHighlightProps) {
  const baseClasses = `inline-flex flex-wrap items-center gap-3 rounded-2xl bg-black/60 text-white px-5 py-3 text-xs sm:text-sm font-medium shadow-lg backdrop-blur ${className}`;

  const content = (
    <>
      <div className="flex flex-col text-right">
        <span className="text-white/90">{description}</span>
        {typeof price === "number" && (
          <span className="text-white font-semibold">
            {formatCurrency(price)}
          </span>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return <div className={baseClasses}>{content}</div>;
}


