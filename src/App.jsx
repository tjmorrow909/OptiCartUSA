import React, { useState, useMemo } from 'react';
import {
  Sun,
  Camera,
  Home,
  ExternalLink,
  CheckCircle2,
  Zap,
  Search,
  Scale,
  Eye,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  ArrowDown,
  X,
  Briefcase,
  Gift,
  Cpu,
  ShoppingBag,
  Smile,
  Copy,
  Check,
} from 'lucide-react';
import { PRODUCTS, CATEGORIES, PERSONAS, FAQ_ITEMS, formatMoney } from './data/products.js';
import SetupFinder from './components/SetupFinder.jsx';
import SavingsCalculator from './components/SavingsCalculator.jsx';
import { QuickViewModal, CompareModal } from './components/Modals.jsx';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activePersona, setActivePersona] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('discount');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [copiedId, setCopiedId] = useState(null);

  const featured = PRODUCTS.find((p) => p.featured) || PRODUCTS[0];
  const currentPersona = PERSONAS.find((p) => p.id === activePersona) || PERSONAS[0];

  const handleSelectPersona = (personaId) => {
    setActivePersona(personaId);
    const p = PERSONAS.find((x) => x.id === personaId);
    if (p) setSortBy(p.sort);
  };

  const handleCopyShareNote = (item, mode) => {
    const note =
      mode === 'team'
        ? `[Order Spec] ${item.name} — ${formatMoney(item.price)} (${item.badge}, Save ${formatMoney(item.originalPrice - item.price)}) | ${item.resolution} • ${item.power} • ${item.storage} | ${item.affLink}`
        : `${item.name} (${formatMoney(item.price)}, ${item.badge}) — ${item.personaNote.gift} ${item.affLink}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(note).catch(() => {});
    }
    setCopiedId(item.id);
    setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
  };

  const personaIcon = (id) => {
    if (id === 'buyer') return <ShoppingBag className="w-4 h-4" />;
    if (id === 'enthusiast') return <Cpu className="w-4 h-4" />;
    if (id === 'noob') return <Smile className="w-4 h-4" />;
    if (id === 'team') return <Briefcase className="w-4 h-4" />;
    if (id === 'gift') return <Gift className="w-4 h-4" />;
    return <Sparkles className="w-4 h-4" />;
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (activePersona !== 'all') {
        const aMatch = a.personas.includes(activePersona) ? 1 : 0;
        const bMatch = b.personas.includes(activePersona) ? 1 : 0;
        if (aMatch !== bMatch) return bMatch - aMatch;
      }
      if (sortBy === 'discount') return b.discountPct - a.discountPct;
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });
    return sorted;
  }, [activeCategory, activePersona, searchQuery, sortBy]);

  const compareItems = useMemo(
    () => PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-canvas/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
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

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#deals" className="hover:text-white transition">Live Deals</a>
            <a href="#finder" className="hover:text-white transition">Setup Finder</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
          </nav>

          <a
            href="#finder"
            className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full brand-gradient-bg text-brand-canvas hover:brightness-110 transition shadow-glow-cta shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" /> Find My Kit
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Asymmetric Featured Hero */}
        <section className="max-w-6xl mx-auto px-4 pt-12 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-brand-cyanMid/35 bg-brand-cyanMid/10 text-brand-cyan text-xs font-semibold mb-5">
                <Zap className="w-3.5 h-3.5" /> End of Year Markdowns — Up to 56% Off Select Kits
              </div>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white mb-5 leading-[1.08]">
                Pro Home Security.{' '}
                <span className="brand-gradient-text">Zero Monthly Fees.</span>
              </h1>
              <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-7">
                Skip guesswork and cloud subscriptions. Compare verified TP-Link Tapo bundles, match the right kit in 10 seconds, and check out directly on the official Tapo Store.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
                <a
                  href="#deals"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl brand-gradient-bg text-brand-canvas font-extrabold text-sm hover:brightness-110 transition shadow-glow-cta"
                >
                  Browse 6 Live Deals <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href="#finder"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 bg-white/[0.04] text-white font-bold text-sm hover:border-brand-cyanMid/50 transition"
                >
                  <Sparkles className="w-4 h-4 text-brand-cyan" /> Take 10s Setup Finder
                </a>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
                {PERSONAS.filter((p) => p.id !== 'all').map((p) => (
                  <a
                    key={p.id}
                    href="#deals"
                    onClick={() => handleSelectPersona(p.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                      activePersona === p.id
                        ? 'brand-gradient-bg text-brand-canvas border-transparent'
                        : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-brand-cyanMid/50 hover:text-white'
                    }`}
                  >
                    {personaIcon(p.id)}
                    {p.label}
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
                <span className="flex items-center gap-1.5"><Camera className="w-4 h-4 text-brand-cyanMid" /> 2K &amp; 4K Clarity</span>
                <span className="flex items-center gap-1.5"><Sun className="w-4 h-4 text-brand-cyanMid" /> Solar &amp; Wire-Free</span>
                <span className="flex items-center gap-1.5"><Home className="w-4 h-4 text-brand-cyanMid" /> Matter Compatible</span>
              </div>
            </div>

            {/* Right Featured Deal Spotlight */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-brand-cyanMid/35 bg-brand-surface/75 backdrop-blur-md overflow-hidden shadow-glow">
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-brand-canvas/60">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-cyan">
                    <ShieldCheck className="w-3.5 h-3.5" /> #1 Top Deal Spotlight
                  </span>
                  <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full brand-gradient-bg text-brand-canvas">
                    Save {formatMoney(featured.originalPrice - featured.price)}
                  </span>
                </div>

                <div
                  className="bg-white p-5 aspect-[4/3] flex items-center justify-center cursor-pointer overflow-hidden group"
                  onClick={() => setSelectedProduct(featured)}
                >
                  <img
                    src={featured.image}
                    alt={featured.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h2 className="text-lg font-extrabold text-white leading-snug">{featured.name}</h2>
                  <p className="text-xs text-slate-400 mt-1 mb-4">{featured.subtitle} • {featured.power}</p>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-2xl font-extrabold text-white">{formatMoney(featured.price)}</span>
                      <span className="text-xs text-slate-500 line-through ml-2">{formatMoney(featured.originalPrice)}</span>
                    </div>
                    <button
                      onClick={() => setSelectedProduct(featured)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-brand-cyanMid/45 bg-brand-cyanMid/10 text-brand-cyan text-xs font-bold hover:bg-brand-cyanMid/20 transition"
                    >
                      <Eye className="w-3.5 h-3.5" /> Quick View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Setup Finder */}
        <SetupFinder products={PRODUCTS} onSelectProduct={setSelectedProduct} />

        {/* Product Catalog */}
        <section id="deals" className="max-w-6xl mx-auto px-4 pb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">Official Tapo Store Picks</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Curated Deals &amp; Bundles
              </h2>
            </div>

            {/* Search & Sort */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search models, solar, doorbell..."
                  aria-label="Search products"
                  className="w-full sm:w-64 pl-9 pr-3 py-2 rounded-xl border border-white/10 bg-brand-surface/75 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-brand-cyanMid/60"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="px-3 py-2 rounded-xl border border-white/10 bg-brand-surface/90 text-sm text-slate-200 focus:outline-none focus:border-brand-cyanMid/60"
              >
                <option value="discount">Sort: Biggest Discount</option>
                <option value="price-asc">Sort: Price Low → High</option>
                <option value="price-desc">Sort: Price High → Low</option>
              </select>
            </div>
          </div>

          {/* Shop Your Way: 4-Persona Mode Switcher */}
          <div className="rounded-2xl border border-white/10 bg-brand-surface/55 p-4 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">
                Shop Your Way
              </span>
              <span className="text-xs text-slate-400">{currentPersona.banner}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {PERSONAS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectPersona(p.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition ${
                    activePersona === p.id
                      ? 'border-brand-cyan bg-brand-cyan/15 text-white shadow-glow'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                  }`}
                >
                  <span className={activePersona === p.id ? 'text-brand-cyan' : 'text-slate-400'}>
                    {personaIcon(p.id)}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-tight truncate">{p.label}</div>
                    <div className="text-[10px] text-slate-400 truncate">{p.shortDesc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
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
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-brand-surface/50 p-10 text-center">
              <p className="text-slate-300 font-semibold">No kits matched &ldquo;{searchQuery}&rdquo;.</p>
              <button
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="mt-3 text-xs font-bold text-brand-cyan hover:underline"
              >
                Clear search &amp; filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => {
                const isComparing = compareIds.includes(item.id);
                const savings = item.originalPrice - item.price;

                return (
                  <article
                    key={item.id}
                    className={`group flex flex-col justify-between rounded-2xl border bg-brand-surface/65 backdrop-blur-md overflow-hidden transition duration-300 ${
                      isComparing
                        ? 'border-brand-cyan shadow-glow'
                        : 'border-white/10 hover:border-brand-cyanMid/45 hover:shadow-glow'
                    }`}
                  >
                    <div>
                      {/* Product Photo */}
                      <div
                        className="relative bg-white aspect-[4/3] p-4 flex items-center justify-center overflow-hidden cursor-pointer"
                        onClick={() => setSelectedProduct(item)}
                      >
                        <span className="absolute top-3 left-3 z-10 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-canvas/90 text-slate-200">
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
                        <span className="opacity-0 group-hover:opacity-100 transition absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-brand-canvas/90 text-white shadow-md">
                          <Eye className="w-3 h-3 text-brand-cyan" /> Quick View Specs
                        </span>
                      </div>

                      {/* Card Details */}
                      <div className="p-5 pb-4">
                        <div className="flex flex-wrap gap-1.5 mb-2.5">
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/[0.06] text-slate-300">
                            {item.resolution}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/[0.06] text-slate-300">
                            {item.power}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-brand-cyan/10 text-brand-cyan">
                            Save {formatMoney(savings)}
                          </span>
                        </div>

                        <h3
                          onClick={() => setSelectedProduct(item)}
                          className="text-lg font-bold text-white mb-1 leading-snug cursor-pointer hover:text-brand-cyan transition"
                        >
                          {item.name}
                        </h3>
                        <p className="text-xs text-slate-400 mb-3">{item.subtitle}</p>
                        {activePersona !== 'all' && item.personaNote?.[activePersona] && (
                          <div className="mb-3 rounded-xl border border-brand-cyanMid/25 bg-brand-cyanMid/[0.07] px-3 py-2">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-brand-cyan">
                              {item.personaTag[activePersona]}
                            </div>
                            <p className="text-[11px] text-slate-200 mt-0.5 leading-snug">
                              {item.personaNote[activePersona]}
                            </p>
                          </div>
                        )}
                        <ul className="space-y-1.5">
                          {item.highlights.slice(0, 3).map((feat, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyanMid shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mx-5 mb-5 pt-4 border-t border-white/10 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="text-xl font-extrabold text-white">{formatMoney(item.price)}</div>
                          <div className="text-xs text-slate-500 line-through">{formatMoney(item.originalPrice)}</div>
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

                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <button
                          onClick={() => toggleCompare(item.id)}
                          className={`inline-flex items-center gap-1.5 font-semibold transition ${
                            isComparing ? 'text-brand-cyan' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          <Scale className="w-3.5 h-3.5" />
                          {isComparing ? 'Added to Compare' : 'Compare Kit'}
                        </button>
                        {activePersona === 'gift' || activePersona === 'team' ? (
                          <button
                            onClick={() => handleCopyShareNote(item, activePersona)}
                            className="inline-flex items-center gap-1 font-semibold text-brand-cyan hover:brightness-110 transition"
                          >
                            {copiedId === item.id ? (
                              <><Check className="w-3 h-3" /> {activePersona === 'team' ? 'Copied Spec' : 'Copied Note'}</>
                            ) : (
                              <><Copy className="w-3 h-3" /> {activePersona === 'team' ? 'Copy Order Spec' : 'Copy Gift Note'}</>
                            )}
                          </button>
                        ) : (
                          <button
                            onClick={() => setSelectedProduct(item)}
                            className="font-semibold text-slate-400 hover:text-brand-cyan transition"
                          >
                            Full Specs →
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Subscription Savings Calculator */}
        <SavingsCalculator />

        {/* FAQ Accordion */}
        <section id="faq" className="max-w-4xl mx-auto px-4 pb-24">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">Before You Buy</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-white/10 bg-brand-surface/55 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-white">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-brand-cyan shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Floating Compare Bar */}
      {compareItems.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-2xl rounded-2xl border border-brand-cyanMid/45 bg-brand-canvas/95 backdrop-blur-md p-3 shadow-glow flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Scale className="w-4 h-4 text-brand-cyan shrink-0" />
            <span className="text-xs font-bold text-white shrink-0">
              {compareItems.length}/3 selected:
            </span>
            <div className="flex gap-1.5 overflow-x-auto">
              {compareItems.map((p) => (
                <button
                  key={p.id}
                  onClick={() => toggleCompare(p.id)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[11px] text-slate-200 whitespace-nowrap hover:bg-red-500/30 transition"
                >
                  {p.name.split(' ')[1]} <X className="w-3 h-3" />
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setShowCompare(true)}
            className="px-4 py-2 rounded-xl brand-gradient-bg text-brand-canvas text-xs font-extrabold whitespace-nowrap hover:brightness-110 transition"
          >
            Compare Now
          </button>
        </div>
      )}

      {/* Modals */}
      <QuickViewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      {showCompare && (
        <CompareModal
          items={compareItems}
          onClose={() => setShowCompare(false)}
          onRemove={(id) => toggleCompare(id)}
        />
      )}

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
