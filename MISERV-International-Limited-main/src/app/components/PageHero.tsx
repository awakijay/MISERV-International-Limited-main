type PageHeroProps = {
  kicker: string;
  title: string;
  copy: string;
  image: string;
  imageAlt: string;
};

export function PageHero({ kicker, title, copy, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-42"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(3,8,72,0.96),rgba(6,18,70,0.84),rgba(4,174,234,0.24))]" />
      <div className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:72px_72px]" />

      <div className="brand-container py-20 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <span className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100 backdrop-blur">
            {kicker}
          </span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-normal sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            {copy}
          </p>
        </div>
      </div>
    </section>
  );
}
