type PageHeroProps = {
  title: string;
  intro: string;
  accent?: string;
};

export function PageHero({ title, intro, accent }: PageHeroProps) {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="container mx-auto grid gap-6 px-6 py-16 lg:grid-cols-[0.8fr_1fr] lg:items-end">
        <div className="space-y-4">
          {accent ? (
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              {accent}
            </span>
          ) : null}
          <h1 className="text-4xl font-semibold uppercase tracking-[0.1em] text-neutral-900 sm:text-5xl">
            {title}
          </h1>
        </div>
        <p className="text-sm text-neutral-600">{intro}</p>
      </div>
    </section>
  );
}
