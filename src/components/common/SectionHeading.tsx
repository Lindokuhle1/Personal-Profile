interface SectionHeadingProps {
  number: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  number,
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{number} / {label}</p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-lead">{description}</p>}
    </div>
  );
}
