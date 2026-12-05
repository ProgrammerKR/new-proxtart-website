import React, { useState } from 'react';
import { HEALTH_VECTORS } from '../data/healthVectors';

export const HealthScorecard: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Strategic' | 'Financial' | 'Operational'>('All');

  const filteredVectors = HEALTH_VECTORS.filter((v) => {
    if (selectedCategory === 'All') return true;
    return v.category === selectedCategory;
  });

  const totalScore = HEALTH_VECTORS.reduce((acc, curr) => acc + curr.score, 0);
  const compositeScore = Math.round(totalScore / HEALTH_VECTORS.length);

  return (
    <section id="health-index" className="py-20 px-4 sm:px-6 lg:px-10 xl:px-12 w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-14">
        <div>
          <div className="text-slate-500 font-mono text-xs sm:text-sm mb-2.5">
            Continuous telemetry diagnostic
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
            10-vector startup health radar
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-normal">
            Continuous algorithmic health index computed across 10 vital venture vectors to detect runway drift and operational bottlenecks early.
          </p>
        </div>

        {/* Composite Score Card */}
        <div className="bg-slate-50 px-6 py-4 rounded-xl border border-slate-200 flex items-center space-x-4 shrink-0 shadow-2xs">
          <div className="w-14 h-14 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-mono font-semibold text-2xl text-slate-900 tabular-nums">
            {compositeScore}
          </div>
          <div>
            <div className="text-xs sm:text-sm font-mono text-slate-500 font-medium">
              Composite index
            </div>
            <div className="text-sm font-semibold text-slate-800 flex items-center space-x-2 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Series A trajectory</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {['All', 'Strategic', 'Financial', 'Operational'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat as 'All' | 'Strategic' | 'Financial' | 'Operational')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {cat} vectors
          </button>
        ))}
      </div>

      {/* Vector Scorecard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5 xl:gap-4">
        {filteredVectors.map((v) => {
          return (
            <div
              key={v.id}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-medium">
                    {v.category}
                  </span>
                  <span className="text-sm font-mono font-semibold text-slate-900 tabular-nums">
                    {v.score}/100
                  </span>
                </div>

                <div className="font-semibold text-sm sm:text-base text-slate-900">{v.name}</div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed font-normal">
                  {v.detail}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs sm:text-sm font-mono text-slate-500 mb-2 font-normal">
                  <span>Signal:</span>
                  <span className="text-slate-800 font-semibold">{v.impactMetric}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div className="h-1.5 bg-slate-700 rounded-full" style={{ width: `${v.score}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
