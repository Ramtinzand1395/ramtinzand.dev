type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
};

export function SectionHeading({ eyebrow, title, text }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <p className="text-sm font-bold text-gold">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-8 text-ink/62">{text}</p>}
    </div>
  );
}
