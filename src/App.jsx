import React, { useState } from 'react';
import { Sun, Camera, Home, ExternalLink, CheckCircle2, Zap } from 'lucide-react';

const PRODUCTS = [
  {
    id: 'c425-4pack',
    category: 'Wireless',
    badge: '56% OFF',
    name: 'Tapo MagCam C425 (4-Pack)',
    subtitle: '2K QHD Wire-Free Magnetic Cameras',
    image: '/products/c425-4pack.jpg',
    price: '$229.96',
    originalPrice: '$519.96',
    highlights: ['Up to 300-day battery life', 'Magnetic swivel mount', 'Free AI person/pet/vehicle detection'],
    affLink: 'https://us.store.tapo.com/pages/best-deals',
  },
  {
    id: 'c460-solar',
    category: 'Solar',
    badge: '43% OFF',
    name: 'Tapo C460 MagCam 4K Solar Kit (2-Pack)',
    subtitle: '4K Ultra HD Solar-Powered Outdoor Security',
    image: '/products/c460-solar.jpg',
    price: '$169.98',
    originalPrice: '$299.98',
    highlights: ['Continuous solar charging', '4K UHD color night vision', 'No monthly subscription fees'],
    affLink: 'https://us.store.tapo.com/pages/best-deals',
  },
  {
    id: 'c660-h500',
    category: 'Bundles',
    badge: '36% OFF',
    name: 'Tapo C660 4K Solar Pan/Tilt + H500 Hub (4-Pack)',
    subtitle: 'Complete Whole-Home Local Storage System',
    image: '/products/c660-h500.jpg',
    price: '$559.95',
    originalPrice: '$879.95',
    highlights: ['360° pan/tilt coverage', 'CentralHub local storage', 'Zero cloud fees required'],
    affLink: 'https://us.store.tapo.com/pages/best-deals',
  },
  {
    id: 'd225-dl130',
    category: 'Bundles',
    badge: '29% OFF',
    name: 'Front Door Premium Bundle (D225 + DL130)',
    subtitle: '2K Video Doorbell + Palm/Fingerprint Lock',
    image: '/products/d225-dl130.jpg',
    price: '$239.98',
    originalPrice: '$339.98',
    highlights: ['180° head-to-toe doorbell view', 'Palm & fingerprint unlock', 'Battery or wired install'],
    affLink: 'https://us.store.tapo.com/pages/best-deals',
  },
  {
    id: 'c246d-2pack',
    category: 'Indoor/Outdoor',
    badge: '19% OFF',
    name: 'Tapo C246D HybridCam Duo (2-Pack)',
    subtitle: '2K Dual-Lens Pan/Tilt Wired Camera',
    image: '/products/c246d-2pack.webp',
    price: '$129.98',
    originalPrice: '$159.98',
    highlights: ['Simultaneous wide + zoom lenses', 'Smart synchronized tracking', 'IP65 indoor/outdoor rated'],
    affLink: 'https://us.store.tapo.com/pages/best-deals',
  },
  {
    id: 'rv50-omni',
    category: 'Smart Home',
    badge: '44% OFF',
    name: 'Tapo RV50 Pro Omni Vacuum Bundle',
    subtitle: '15,000Pa LiDAR Robot Vacuum & Mop',
    image: '/products/rv50-omni.jpg',
    price: '$399.99',
    originalPrice: '$719.99',
    highlights: ['Self-cleaning omni dock', 'Dual-laser obstacle nav', 'Extra dust bags included'],
    affLink: 'https://us.store.tapo.com/pages/best-deals',
  },
];

const CATEGORIES = ['All', 'Wireless', 'Solar', 'Bundles', 'Indoor/Outdoor', 'Smart Home'];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-canvas/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src="/brand/opticart-mark-192.png"
              alt="OptiCartUSA logo"
              className="w-9 h-9 rounded-lg object-cover ring-1 ring-brand-cyanMid/30 shadow-glow transition group-hover:ring-brand-cyan/70"
            />
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-lg tracking-tight text-white">
                OptiCart<span className="brand-gradient-text">USA</span>
              </span>
              <span className="text-[10px] font-medium tracking-wider uppercase text-slate-400">
                Verified Security Deals
              </span>
            </div>
          </a>
          <a
            href="#deals"
            className="text-xs font-bold px-4 py-2 rounded-full brand-gradient-bg text-brand-canvas hover:brightness-110 transition shadow-glow-cta"
          >
            View Live Deals
          </a>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 pt-14 pb-12 text-center">
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-brand-cyan/20 blur-2xl" />
              <img
                src="/brand/opticart-mark-512.png"
                alt="OptiCartUSA shield emblem"
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-1 ring-brand-cyanMid/35 shadow-glow"
              />
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-brand-cyanMid/35 bg-brand-cyanMid/10 text-brand-cyan text-xs font-semibold mb-6">
            <Zap className="w-3.5 h-3.5" /> End of Year Markdowns — Up to 56% Off Select Kits
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-5">
            Pro Home Security.<br />
            <span className="brand-gradient-text">
              Zero Monthly Fees.
            </span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Curated TP-Link Tapo camera bundles, solar kits, and Matter smart home gear with local microSD storage and free smart AI detection.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-300">
            <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-brand-cyanMid" /> 2K &amp; 4K Clarity</span>
            <span className="flex items-center gap-1.5"><Sun className="w-4 h-4 text-brand-cyanMid" /> Solar &amp; Wire-Free</span>
            <span className="flex items-center gap-1.5"><Home className="w-4 h-4 text-brand-cyanMid" /> Matter Compatible</span>
          </div>
        </section>

        {/* Filter Bar */}
        <section id="deals" className="max-w-6xl mx-auto px-4 pb-20">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition border ${
                  activeCategory === cat
                    ? 'brand-gradient-bg text-brand-canvas border-transparent shadow-glow-cta'
                    : 'bg-brand-surface/70 text-slate-300 border-white/10 hover:text-white hover:border-brand-cyanMid/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-brand-surface/65 backdrop-blur-md overflow-hidden hover:border-brand-cyanMid/45 hover:shadow-glow transition duration-300"
              >
                <div>
                  {/* Product Photo */}
                  <div className="relative bg-white aspect-[4/3] p-4 flex items-center justify-center overflow-hidden">
                    <span className="absolute top-3 left-3 z-10 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-canvas/90 text-slate-200 backdrop-blur-sm">
                      {item.category}
                    </span>
                    <span className="absolute top-3 right-3 z-10 text-[11px] font-extrabold px-2.5 py-1 rounded-full brand-gradient-bg text-brand-canvas shadow-sm">
                      {item.badge}
                    </span>
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Card Details */}
                  <div className="p-6 pb-4">
                    <h3 className="text-lg font-bold text-white mb-1 leading-snug">{item.name}</h3>
                    <p className="text-sm text-slate-400 mb-4">{item.subtitle}</p>
                    <ul className="space-y-2 mb-2">
                      {item.highlights.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-brand-cyanMid shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mx-6 mb-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xl font-extrabold text-white">{item.price}</div>
                    <div className="text-xs text-slate-500 line-through">{item.originalPrice}</div>
                  </div>
                  <a
                    href={item.affLink}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl brand-gradient-bg text-brand-canvas font-bold text-sm hover:brightness-110 transition shadow-glow-cta whitespace-nowrap"
                  >
                    Shop Deal <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Footer with FTC Affiliate Disclosure */}
      <footer className="border-t border-white/10 bg-brand-canvas/95 py-8 px-4 text-center text-xs text-slate-400">
        <div className="max-w-4xl mx-auto space-y-2">
          <p className="font-bold text-slate-200 flex items-center justify-center gap-2">
            <img src="/brand/favicon-32x32.png" alt="" className="w-4 h-4 rounded-sm" />
            OptiCart<span className="brand-gradient-text">USA</span> — Verified Security. Smart Deals.
          </p>
          <p>
            <strong className="text-slate-300">Affiliate Disclosure:</strong> As an independent TP-Link Tapo affiliate partner, we may earn a commission from qualifying purchases made through links on this site at no extra cost to you.
          </p>
          <p className="text-slate-500">Prices, bundles, and promotions are subject to change on the official TP-Link Tapo Store. © {new Date().getFullYear()} OptiCartUSA.</p>
        </div>
      </footer>
    </div>
  );
}
