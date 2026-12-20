import React, { useState, useMemo } from 'react';
import { Sparkles, Check, ArrowRight, RotateCcw } from 'lucide-react';
import { formatMoney } from '../data/products.js';

const GOALS = [
  { id: 'whole-home', label: 'Whole-Home Security', desc: '3–4+ cameras' },
  { id: 'outdoor', label: 'Yard & Driveway', desc: 'Weatherproof outdoor' },
  { id: 'entryway', label: 'Front Door Upgrade', desc: 'Doorbell + lock' },
  { id: 'smart-home', label: 'Indoor & Smart Home', desc: 'Cleaning & indoors' },
];

const POWER = [
  { id: 'any', label: 'Any Power' },
  { id: 'solar', label: 'Solar (No Charging)' },
  { id: 'battery', label: 'Wire-Free Battery' },
  { id: 'wired', label: 'Wired / Dock' },
];

const BUDGETS = [
  { id: 'any', label: 'Any Budget' },
  { id: 'value', label: 'Under $200' },
  { id: 'mid', label: '$200 – $300' },
  { id: 'premium', label: '$300+' },
];

export default function SetupFinder({ products, onSelectProduct }) {
  const [goal, setGoal] = useState('whole-home');
  const [power, setPower] = useState('any');
  const [budget, setBudget] = useState('any');

  const topMatch = useMemo(() => {
    const scored = products.map((p) => {
      let score = 0;
      if (p.bestFor.includes(goal)) score += 50;
      if (power === 'any' || p.powerTag === power) score += 30;
      if (budget === 'any' || p.budgetTier === budget) score += 20;
      // Tie-break slightly by discount
      score += p.discountPct * 0.1;
      return { product: p, score: Math.min(99, Math.round(score)) };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored[0];
  }, [products, goal, power, budget]);

  const match = topMatch.product;
  const savings = match.originalPrice - match.price;

  return (
    <section id="finder" className="max-w-6xl mx-auto px-4 pb-16">
      <div className="rounded-3xl border border-brand-cyanMid/25 bg-gradient-to-br from-brand-surface/90 via-brand-canvas/95 to-brand-surface/80 p-6 sm:p-8 shadow-glow backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-cyan mb-1">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Setup Finder
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Not sure which kit fits? Match in 10 seconds.
            </h2>
          </div>
          <button
            onClick={() => { setGoal('whole-home'); setPower('any'); setBudget('any'); }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">1. Primary Goal</p>
              <div className="grid grid-cols-2 gap-2.5">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border transition ${
                      goal === g.id
                        ? 'border-brand-cyan bg-brand-cyan/15 text-white shadow-glow'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-sm font-bold leading-tight">{g.label}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{g.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">2. Power Setup</p>
                <div className="flex flex-wrap gap-2">
                  {POWER.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setPower(opt.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        power === opt.id
                          ? 'brand-gradient-bg text-brand-canvas border-transparent'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">3. Budget Target</p>
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setBudget(opt.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        budget === opt.id
                          ? 'brand-gradient-bg text-brand-canvas border-transparent'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Live Recommendation Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-brand-cyanMid/35 bg-brand-canvas/80 p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-brand-cyan">
                <Check className="w-3.5 h-3.5" /> Best Match ({topMatch.score}% fit)
              </span>
              <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full brand-gradient-bg text-brand-canvas">
                Save {formatMoney(savings)}
              </span>
            </div>

            <div className="flex gap-3.5 items-center mb-4">
              <div className="w-24 h-24 shrink-0 rounded-xl bg-white p-2 flex items-center justify-center overflow-hidden">
                <img src={match.image} alt={match.name} className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-white leading-snug">{match.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{match.resolution} • {match.power}</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-xl font-extrabold text-white">{formatMoney(match.price)}</span>
                  <span className="text-xs text-slate-500 line-through">{formatMoney(match.originalPrice)}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onSelectProduct(match)}
                className="px-3 py-2 rounded-xl border border-white/15 text-xs font-bold text-white hover:border-brand-cyanMid/50 transition"
              >
                Inspect Details
              </button>
              <a
                href={match.affLink}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl brand-gradient-bg text-brand-canvas text-xs font-extrabold hover:brightness-110 transition shadow-glow-cta"
              >
                Shop Match <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
