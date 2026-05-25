import { useMemo, useState } from "react";
import { categories, menuItems } from "../data/menuData.js";
import { MenuCard } from "../components/MenuCard.jsx";

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("Main Courses");
  const filteredItems = useMemo(
    () => menuItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  return (
    <main className="min-h-screen bg-[#fbf3e6] text-cocoa">
      <section className="relative overflow-hidden px-4 pb-16 pt-32 md:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(216,168,79,.2),transparent_24rem),radial-gradient(circle_at_86%_18%,rgba(127,138,75,.18),transparent_26rem)]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-extrabold uppercase text-terracotta">Dedicated Menu</p>
          <div className="grid gap-8 lg:grid-cols-[1fr_.7fr] lg:items-end">
            <div>
              <h1 className="font-display text-6xl font-bold leading-[.92] md:text-8xl">Fresh, organic-inspired plates for every mood.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-cocoa/68">
                Browse LaBella Lounge favorites by category. Every card uses realistic food photography, clear pricing, and a smooth mobile-first layout.
              </p>
            </div>
            <div className="rounded-[1.8rem] border border-cocoa/10 bg-white/70 p-6 shadow-[0_24px_70px_rgba(46,31,22,.12)] backdrop-blur">
              <p className="text-sm font-extrabold uppercase text-cocoa/45">Order & Reservations</p>
              <p className="mt-2 text-2xl font-bold">Call 0706 831 8737 or order on WhatsApp.</p>
              <a
                className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-cocoa px-6 text-sm font-extrabold uppercase text-cream transition hover:-translate-y-1"
                href="https://wa.me/2347068318737?text=I%20want%20to%20order%20from%20LaBella%20Lounge"
                target="_blank"
                rel="noopener"
              >
                Order Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-[73px] z-30 border-y border-cocoa/10 bg-[#fbf3e6]/90 px-4 py-3 backdrop-blur-xl md:px-10">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`${isActive ? "bg-cocoa text-cream" : "bg-white text-cocoa hover:bg-harvest/20"} shrink-0 rounded-full border border-cocoa/10 px-5 py-3 text-sm font-extrabold transition`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-14 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase text-terracotta">Now Showing</p>
              <h2 className="font-display text-5xl font-bold md:text-7xl">{activeCategory}</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-cocoa/62">{filteredItems.length} premium sample items. Prices are sample estimates and can be updated anytime.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredItems.map((item) => (
              <MenuCard key={`${item.category}-${item.name}`} item={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
