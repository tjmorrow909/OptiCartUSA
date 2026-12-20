import React, { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Star,
  Briefcase,
  Gift,
  Copy,
  Check,
} from 'lucide-react';
import { formatMoney } from '../data/products.js';

export function QuickViewModal({ product, onClose }) {
  const [copiedMode, setCopiedMode] = useState(null);

  useEffect(() => {
    setCopiedMode(null);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;
  const savings = product.originalPrice - product.price;

  const handleCopy = (mode) => {
    const text =
      mode === 'team'
        ? `[Order Spec] ${product.name} — ${formatMoney(product.price)} (${product.badge}, Save ${formatMoney(savings)}) | ${product.resolution} • ${product.power} • ${product.storage} | ${product.affLink}`
        : `${product.name} (${formatMoney(product.price)}, ${product.badge}) — ${product.personaNote?.gift || product.subtitle} ${product.affLink}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode((curr) => (curr === mode ? null : curr)), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-brand-cyanMid/35 bg-brand-canvas shadow-glow grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-brand-canvas/85 border border-white/15 text-slate-300 hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image side */}
        <div className="bg-white p-6 flex items-center justify-center min-h-[260px]">
          <img src={product.image} alt={product.name} className="w-full max-h-[340px] object-contain" />
        </div>

        {/* Specs side */}
        <div className="p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-cyanMid/15 text-brand-cyan">
                {product.category}
              </span>
              <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full brand-gradient-bg text-brand-canvas">
                {product.badge}
              </span>
            </div>

            <h3 className="text-xl font-extrabold text-white leading-snug">{product.name}</h3>
            <p className="text-sm text-slate-400 mt-1">{product.subtitle}</p>
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 mt-2">
              <Star className="w-3.5 h-3.5 fill-amber-400" /> {product.rating} / 5.0
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mt-3">{product.summary}</p>

            {/* Technical Specs Grid (Enthusiasts) */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">Resolution</div>
                <div className="text-xs font-bold text-white mt-0.5">{product.resolution}</div>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">Power</div>
                <div className="text-xs font-bold text-white mt-0.5">{product.power}</div>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">Storage</div>
                <div className="text-xs font-bold text-white mt-0.5">{product.storage}</div>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-500">Coverage</div>
                <div className="text-xs font-bold text-white mt-0.5">{product.coverage}</div>
              </div>
            </div>

            {/* Key Benefits (First-Timers & Enthusiasts) */}
            <ul className="space-y-1.5 mt-4">
              {product.highlights.map((feat, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyanMid shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* Unified Handoff Notes (Team / Investor + Gift Buyer) */}
            {product.personaNote && (
              <div className="grid grid-cols-1 gap-2 mt-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-brand-cyan">
                      <Briefcase className="w-3 h-3" /> For Teams &amp; Properties
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug mt-0.5">{product.personaNote.team}</p>
                  </div>
                  <button
                    onClick={() => handleCopy('team')}
                    className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-white/15 text-[10px] font-bold text-slate-200 hover:border-brand-cyanMid/50 hover:text-white transition"
                  >
                    {copiedMode === 'team' ? <><Check className="w-3 h-3 text-brand-cyan" /> Copied</> : <><Copy className="w-3 h-3" /> Spec</>}
                  </button>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-brand-sky">
                      <Gift className="w-3 h-3" /> Buying as a Gift
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug mt-0.5">{product.personaNote.gift}</p>
                  </div>
                  <button
                    onClick={() => handleCopy('gift')}
                    className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-white/15 text-[10px] font-bold text-slate-200 hover:border-brand-cyanMid/50 hover:text-white transition"
                  >
                    {copiedMode === 'gift' ? <><Check className="w-3 h-3 text-brand-cyan" /> Copied</> : <><Copy className="w-3 h-3" /> Note</>}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-2xl font-extrabold text-white">{formatMoney(product.price)}</span>
                <span className="text-sm text-slate-500 line-through ml-2">{formatMoney(product.originalPrice)}</span>
              </div>
              <span className="text-xs font-bold text-brand-cyan">Save {formatMoney(savings)}</span>
            </div>
            <a
              href={product.affLink}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl brand-gradient-bg text-brand-canvas font-extrabold text-sm hover:brightness-110 transition shadow-glow-cta"
            >
              Shop Official Tapo Deal <ExternalLink className="w-4 h-4" />
            </a>
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-cyanMid" /> Verified link to us.store.tapo.com
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CompareModal({ items, onClose, onRemove }) {
  if (!items.length) return null;

  const rows = [
    { label: 'Bundle Price', render: (p) => <span className="font-extrabold text-white">{formatMoney(p.price)}</span> },
    { label: 'You Save', render: (p) => <span className="text-brand-cyan font-bold">{formatMoney(p.originalPrice - p.price)} ({p.badge})</span> },
    { label: 'Resolution / Nav', render: (p) => p.resolution },
    { label: 'Power', render: (p) => p.power },
    { label: 'Storage', render: (p) => p.storage },
    { label: 'Coverage', render: (p) => p.coverage },
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Compare Tapo Kits"
    >
      <div
        className="relative w-full max-w-4xl max-h-[88vh] overflow-auto rounded-3xl border border-brand-cyanMid/35 bg-brand-canvas p-6 shadow-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-extrabold text-white">Side-by-Side Comparison</h3>
          <button
            onClick={onClose}
            aria-label="Close comparison"
            className="p-2 rounded-full border border-white/15 text-slate-300 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <table className="w-full text-left border-collapse min-w-[540px]">
          <thead>
            <tr>
              <th className="w-36 pb-4 text-xs uppercase tracking-wider text-slate-500 font-semibold">Feature</th>
              {items.map((p) => (
                <th key={p.id} className="pb-4 px-3 align-top">
                  <div className="rounded-xl bg-white p-2 h-28 flex items-center justify-center mb-2 relative">
                    <button
                      onClick={() => onRemove(p.id)}
                      aria-label={`Remove ${p.name}`}
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-brand-canvas/85 text-white hover:bg-red-500 transition"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="text-xs font-bold text-white leading-snug">{p.name}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-sm text-slate-300">
            {rows.map((row) => (
              <tr key={row.label}>
                <td className="py-3 text-xs font-semibold text-slate-400">{row.label}</td>
                {items.map((p) => (
                  <td key={p.id} className="py-3 px-3 text-xs">{row.render(p)}</td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="py-4" />
              {items.map((p) => (
                <td key={p.id} className="py-4 px-3">
                  <a
                    href={p.affLink}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 w-full px-3 py-2 rounded-xl brand-gradient-bg text-brand-canvas text-xs font-extrabold hover:brightness-110 transition"
                  >
                    Shop Deal <ExternalLink className="w-3 h-3" />
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function InfoModal({ type, onClose }) {
  useEffect(() => {
    if (!type) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  const content = {
    privacy: {
      title: 'Privacy Policy',
      body: [
        'OptiCartUSA does not require account registration, collect payment details, or store personal information directly on this site.',
        'When you click an outbound deal link to the official US TP-Link Tapo Store (us.store.tapo.com), affiliate tracking parameters may be used by our affiliate partner (Impact.com) strictly to attribute qualifying purchases.',
        'Standard hosting logs (such as IP address and browser user agent) may be processed temporarily by our hosting provider (Render) for security and uptime.',
      ],
    },
    terms: {
      title: 'Terms of Service',
      body: [
        'OptiCartUSA is an independent affiliate curation site highlighting TP-Link Tapo security cameras, bundles, and smart home products.',
        'All prices, bundle contents, availability, and promotions are subject to change without notice on the official TP-Link Tapo Store. Always verify final pricing and warranty terms before checking out.',
        'As an affiliate partner, OptiCartUSA may earn a commission on qualifying purchases made through links on this site at no additional cost to you.',
      ],
    },
    contact: {
      title: 'Contact OptiCartUSA',
      body: [
        'Have a question about a Tapo bundle listing, broken link, partnership, or compliance inquiry?',
        'Reach out directly via email and we will respond as soon as possible.',
      ],
      email: 'tjmorrow909@gmail.com',
    },
  }[type];

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl border border-brand-cyanMid/35 bg-brand-canvas p-6 shadow-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-4">
          <h3 className="text-xl font-extrabold text-white">{content.title}</h3>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full border border-white/15 text-slate-300 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
          {content.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {content.email && (
            <div className="pt-2">
              <a
                href={`mailto:${content.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl brand-gradient-bg text-brand-canvas font-bold text-sm hover:brightness-110 transition"
              >
                {content.email}
              </a>
            </div>
          )}
        </div>
        <p className="mt-5 pt-4 border-t border-white/10 text-[11px] text-slate-500">
          Last updated: December 2026 • OptiCartUSA
        </p>
      </div>
    </div>
  );
}
