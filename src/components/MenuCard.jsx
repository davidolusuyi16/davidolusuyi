export function MenuCard({ item }) {
  return (
    <article className="group overflow-hidden rounded-[1.6rem] border border-cocoa/10 bg-white shadow-[0_20px_60px_rgba(46,31,22,0.12)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_80px_rgba(46,31,22,0.18)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-cocoa/10">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-xs font-extrabold uppercase text-cocoa shadow-sm">
          {item.category}
        </div>
      </div>
      <div className="grid gap-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-3xl font-bold leading-none text-cocoa">{item.name}</h3>
          <span className="shrink-0 rounded-full bg-harvest/15 px-3 py-1 text-sm font-extrabold text-cocoa">{item.price}</span>
        </div>
        <p className="text-sm leading-6 text-cocoa/68">{item.description}</p>
      </div>
    </article>
  );
}
