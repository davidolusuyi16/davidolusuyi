const whatsappReservation =
  "https://wa.me/2347068318737?text=I%20want%20to%20make%20a%20reservation%20at%20LaBella%20Lounge";
const whatsappOrder = "https://wa.me/2347068318737?text=I%20want%20to%20order%20from%20LaBella%20Lounge";

export function HomePage({ onNavigate }) {
  return (
    <main>
      <section id="home" className="relative grid min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 md:px-10">
        <div className="absolute inset-0 scale-105 bg-[linear-gradient(rgba(8,6,9,.22),rgba(8,6,9,.76)),url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2200&q=85')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_60%,rgba(216,168,79,.22),transparent_22rem),linear-gradient(90deg,rgba(8,6,9,.93),rgba(20,6,28,.62),rgba(8,6,9,.34))]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1fr_390px] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-extrabold uppercase text-harvest">Restaurant & Lounge - Ebute-Metta, Lagos</p>
            <h1 className="max-w-4xl font-display text-[4.1rem] font-bold leading-[.9] text-cream md:text-8xl lg:text-[9rem]">
              Welcome to LaBella Lounge
            </h1>
            <p className="mt-6 max-w-xl text-lg text-cream/80 md:text-2xl">Where taste meets elegance in the heart of Lagos.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappReservation} target="_blank" rel="noopener" className="btn-gold">
                Reserve a Table
              </a>
              <a href={whatsappOrder} target="_blank" rel="noopener" className="btn-glass">
                Order on WhatsApp
              </a>
              <button type="button" onClick={() => onNavigate("/menu")} className="btn-glass">
                View Full Menu
              </button>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-cream/75 sm:flex sm:flex-wrap">
              {["4.8 star rating", "Open daily until 12 AM", "Dine-in - Takeaway - Delivery"].map((item) => (
                <span key={item} className="rounded-full border border-cream/15 bg-white/10 px-4 py-2 backdrop-blur">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <aside className="hidden rounded-[1.6rem] border border-harvest/20 bg-white/10 p-6 shadow-glow backdrop-blur-xl lg:block">
            <p className="mb-3 text-xs font-extrabold uppercase text-harvest">Tonight at LaBella</p>
            <h2 className="font-display text-5xl font-bold leading-none">Premium tables, late plates, smooth drinks.</h2>
            <div className="my-5 grid divide-y divide-cream/10 text-cream/80">
              <p className="py-3"><span className="block text-xs font-extrabold uppercase text-cream/50">Best for</span>Dates, birthdays, hangouts</p>
              <p className="py-3"><span className="block text-xs font-extrabold uppercase text-cream/50">Average spend</span>₦1,000 - ₦10,000 per person</p>
              <p className="py-3"><span className="block text-xs font-extrabold uppercase text-cream/50">Hours</span>Open daily, closes 12 AM</p>
            </div>
            <a href={whatsappReservation} target="_blank" rel="noopener" className="btn-gold w-full">
              Book on WhatsApp
            </a>
          </aside>
        </div>
      </section>

      <section className="grid border-y border-cream/10 bg-white/[.035] md:grid-cols-4">
        {[
          ["4.8/5", "Guest rating"],
          ["52+", "Customer reviews"],
          ["12 AM", "Late-night dining"],
          ["Glovo", "Delivery partner"],
        ].map(([value, label]) => (
          <div key={label} className="border-b border-r border-cream/10 p-6 md:p-10">
            <strong className="block font-display text-5xl text-harvest">{value}</strong>
            <span className="text-xs font-extrabold uppercase text-cream/60">{label}</span>
          </div>
        ))}
      </section>

      <section id="about" className="section-dark">
        <div className="section-wrap grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">About LaBella</p>
            <h2 className="section-title">Elegant dining, late-night rhythm, and a Lagos lounge mood.</h2>
            <p className="section-text">
              LaBella Lounge blends relaxed luxury with a cinematic nightlife atmosphere for romantic dates, stylish hangouts,
              celebrations, and late-night dining.
            </p>
          </div>
          <div className="rounded-[1.6rem] border border-cream/10 bg-white/10 p-6 shadow-glow backdrop-blur">
            <strong className="block font-display text-8xl text-harvest">4.8</strong>
            <p className="mb-5 text-sm font-extrabold uppercase text-cream/55">star rating from 52 reviews</p>
            <div className="grid gap-4 text-cream/82">
              <p><span className="block text-xs font-extrabold uppercase text-cream/50">Location</span>Bola St, Glover St & Ebute-Metta, Lagos</p>
              <p><span className="block text-xs font-extrabold uppercase text-cream/50">Hours</span>Open daily - closes at 12 AM</p>
              <p><span className="block text-xs font-extrabold uppercase text-cream/50">Price</span>₦1,000 - ₦10,000 per person</p>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="section-dark">
        <div className="section-wrap">
          <p className="eyebrow">Menu Preview</p>
          <h2 className="section-title max-w-3xl">Signature tastes for golden nights.</h2>
          <div className="mt-8">
            <button type="button" onClick={() => onNavigate("/menu")} className="btn-gold">
              Open Dedicated Menu Page
            </button>
          </div>
        </div>
      </section>

      <section id="experience" className="section-dark">
        <div className="section-wrap grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow">The Lounge Vibe</p>
            <h2 className="section-title">Not just a restaurant - it is an unforgettable experience.</h2>
            <p className="section-text">Come for the food, stay for the glow: comfortable seating, mood lighting, cocktails, music, and social energy.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80",
            ].map((src) => (
              <img key={src} src={src} alt="LaBella Lounge atmosphere" loading="lazy" className="h-72 rounded-[1.4rem] object-cover shadow-glow" />
            ))}
          </div>
        </div>
      </section>

      <section id="location" className="section-dark">
        <div className="section-wrap grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div className="rounded-[1.6rem] border border-cream/10 bg-white/10 p-6 shadow-glow">
            <p className="eyebrow">Find Us</p>
            <h2 className="section-title">Inside LSDP Housing Estate, Ebute-Metta.</h2>
            <p className="section-text">Bola St, Glover St & Ebute-Metta, Lagos, Nigeria.</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Ebute-Metta%20Lagos%20Nigeria%20LSDP%20Housing%20Estate" target="_blank" rel="noopener" className="btn-gold mt-6">
              Get Directions
            </a>
          </div>
          <iframe
            title="Map of Ebute-Metta Lagos"
            src="https://www.google.com/maps?q=Ebute-Metta%2C%20Lagos%2C%20Nigeria&output=embed"
            loading="lazy"
            className="h-[430px] w-full rounded-[1.6rem] border border-cream/10 grayscale"
          />
        </div>
      </section>

      <section id="contact" className="section-dark">
        <div className="section-wrap rounded-[1.8rem] border border-cream/10 bg-white/10 p-8 text-center shadow-glow">
          <p className="eyebrow">Reservations & Orders</p>
          <h2 className="section-title mx-auto max-w-3xl">Ready for a premium Lagos lounge night?</h2>
          <p className="section-text mx-auto max-w-2xl">Call, reserve, or place your order directly. We are open daily and close at 12 AM.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a className="btn-gold" href={whatsappReservation} target="_blank" rel="noopener">WhatsApp LaBella</a>
            <a className="btn-glass" href="tel:07068318737">Call 0706 831 8737</a>
          </div>
        </div>
      </section>
    </main>
  );
}
