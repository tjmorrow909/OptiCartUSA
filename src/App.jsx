import React, { useState } from 'react';
import { ShieldCheck, Sun, Camera, Home, ExternalLink, CheckCircle2, Zap } from 'lucide-react';

const PRODUCTS = [
  {
    id: 'c425-4pack',
    category: 'Wireless',
    badge: '56% OFF',
    name: 'Tapo MagCam C425 (4-Pack)',
    subtitle: '2K QHD Wire-Free Magnetic Cameras',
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
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <ShieldCheck className="w-6 h-6 text-cyan-400" />
            <span>TapoHub <span className="text-zinc-500 font-normal">Select</span></span>
          </div>
          <a
            href="#deals"
            className="text-xs font-medium px-4 py-2 rounded-full bg-cyan-500 text-zinc-950 hover:bg-cyan-400 transition"
          >
            View Live Deals
          </a>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 pt-20 pb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-medium mb-6">
            <Zap className="w-3.5 h-3.5" /> End of Year Markdowns — Up to 56% Off Select Kits
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-5">
            Pro Home Security.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Zero Monthly Fees.
            </span>
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Curated TP-Link Tapo camera bundles, solar kits, and Matter smart home gear with local microSD storage and free smart AI detection.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-300">
            <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-cyan-400" /> 2K & 4K Clarity</span>
            <span className="flex items-center gap-1.5"><Sun className="w-4 h-4 text-cyan-400" /> Solar & Wire-Free</span>
            <span className="flex items-center gap-1.5"><Home className="w-4 h-4 text-cyan-400" /> Matter Compatible</span>
          </div>
        </section>

        {/* Filter Bar */}
        <section id="deals" className="max-w-6xl mx-auto px-4 pb-20">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition border ${
                  activeCategory === cat
                    ? 'bg-white text-zinc-950 border-white'
                    : 'bg-zinc-900/60 text-zinc-400 border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/50 backdrop-blur-sm p-6 hover:border-cyan-500/40 transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                  <p className="text-sm text-zinc-400 mb-5">{item.subtitle}</p>
                  <ul className="space-y-2 mb-6">
                    {item.highlights.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xl font-extrabold text-white">{item.price}</div>
                    <div className="text-xs text-zinc-500 line-through">{item.originalPrice}</div>
                  </div>
                  <a
                    href={item.affLink}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 text-zinc-950 font-semibold text-sm hover:bg-cyan-400 transition"
                  >
                    Shop Deal <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer with FTC Affiliate Disclosure */}
      <footer className="border-t border-white/10 bg-zinc-950/90 py-8 px-4 text-center text-xs text-zinc-500">
        <div className="max-w-4xl mx-auto space-y-2">
          <p>
            <strong className="text-zinc-400">Affiliate Disclosure:</strong> As an independent TP-Link Tapo affiliate partner, we may earn a commission from qualifying purchases made through links on this site at no extra cost to you.
          </p>
          <p>Prices, bundles, and promotions are subject to change on the official TP-Link Tapo Store. © {new Date().getFullYear()} TapoHub Select.</p>
        </div>
      </footer>
    </div>
  );
}
