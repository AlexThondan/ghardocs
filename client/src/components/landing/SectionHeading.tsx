type Props = {
  eyebrow: string;
  title: string;
  body?: string;
};

export default function SectionHeading({ eyebrow, title, body }: Props) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-saffron">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">{title}</h2>
      {body ? <p className="mt-4 text-base leading-7 text-textSecondary sm:text-lg">{body}</p> : null}
    </div>
  );
}