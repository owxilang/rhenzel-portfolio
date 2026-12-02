type Props = { eyebrow: string; title: string; description?: string };

export function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-3xl font-medium tracking-[-0.045em] sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-xl leading-7 text-muted">{description}</p>}
    </div>
  );
}
