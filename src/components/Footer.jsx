import { Logo } from "./Logo.jsx";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-black/25 px-4 py-10 text-cream/70 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Logo compact />
          <p className="mt-3">Taste. Luxury. Experience.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm font-extrabold uppercase text-harvest">
          <a href="tel:07068318737">Call</a>
          <a href="https://wa.me/2347068318737" target="_blank" rel="noopener">
            WhatsApp
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener">
            Instagram
          </a>
        </div>
        <p className="text-xs text-cream/55">Copyright {new Date().getFullYear()} LaBella Lounge. All rights reserved.</p>
      </div>
    </footer>
  );
}
