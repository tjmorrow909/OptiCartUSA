import React, { useState } from 'react';
import { DollarSign, ShieldCheck } from 'lucide-react';
import { formatMoney } from '../data/products.js';

const TYPICAL_CLOUD_PER_CAM_MONTHLY = 4.99;

export default function SavingsCalculator() {
  const [cameras, setCameras] = useState(4);
  const [years, setYears] = useState(3);

  const cloudCost = cameras * TYPICAL_CLOUD_PER_CAM_MONTHLY * 12 * years;

  return (
    <section className="max-w-6xl mx-auto px-4 pb-16">
      <div className="rounded-3xl border border-white/10 bg-brand-surface/55 backdrop-blur-md p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-cyanMid mb-1">
                <DollarSign className="w-3.5 h-3.5" /> Subscription Savings Calculator
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                See what you keep with $0/mo local storage
              </h2>
              <p className="text-sm text-slate-400 mt-1.5">
                Compared against a typical ${TYPICAL_CLOUD_PER_CAM_MONTHLY}/month cloud recording fee per camera.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <div className="flex justify-between text-sm font-semibold mb-1.5">
                  <span className="text-slate-300">Number of cameras</span>
                  <span className="text-brand-cyan font-bold">{cameras} cameras</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={cameras}
                  onChange={(e) => setCameras(Number(e.target.value))}
                  className="w-full accent-[#1CF5FC] cursor-pointer"
                />
              </label>

              <label className="block">
                <div className="flex justify-between text-sm font-semibold mb-1.5">
                  <span className="text-slate-300">Years of ownership</span>
                  <span className="text-brand-cyan font-bold">{years} {years === 1 ? 'year' : 'years'}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-[#1CF5FC] cursor-pointer"
                />
              </label>
            </div>
          </div>

          <div className="md:col-span-5 rounded-2xl border border-brand-cyanMid/30 bg-brand-canvas/85 p-6 text-center shadow-glow">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-cyan/15 text-brand-cyan mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Estimated Cloud Fees Avoided
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold brand-gradient-text my-2 tracking-tight">
              {formatMoney(cloudCost)}
            </div>
            <div className="text-xs text-slate-400">
              Tapo local microSD / H500 Hub: <strong className="text-white">$0.00 / month</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
