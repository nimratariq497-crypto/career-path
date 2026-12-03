type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
};

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <section className="border-b border-career-ink/5 bg-career-paper">
      <div className="container-shell grid gap-8 py-16 md:grid-cols-[1fr_0.65fr] md:items-end md:py-20">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-career-ink sm:text-5xl md:text-6xl">{title}</h1>
        </div>
        <div className="md:pb-1">
          <p className="max-w-lg text-base leading-7 text-career-slate md:text-lg">{description}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
