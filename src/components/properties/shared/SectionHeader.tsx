export interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  className?: string;
}

export default function SectionHeader({
  subtitle,
  title,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      {subtitle && (
        <p className="text-sm uppercase tracking-[0.3em] text-pink-600 font-semibold">
          {subtitle}
        </p>
      )}
      <h2 className="text-3xl font-semibold text-gray-900">{title}</h2>
    </div>
  );
}

