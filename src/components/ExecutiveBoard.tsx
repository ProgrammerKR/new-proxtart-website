import React, { useState, useEffect } from 'react';
import { OFFICERS } from '../data/officers';
import { Officer } from '../types';
import {
  ArrowRight,
  X,
  FileCheck,
  GraduationCap,
  Quote
} from 'lucide-react';

export const ExecutiveBoard: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'core' | 'tech' | 'growth'>('all');
  const [selectedOfficer, setSelectedOfficer] = useState<Officer | null>(null);

  const filteredOfficers = OFFICERS.filter((o) => {
    if (filter === 'all') return true;
    return o.category === filter;
  });

  useEffect(() => {
    if (!selectedOfficer) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedOfficer(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedOfficer]);

  return (
    <section id="executive-board" className="py-20 bg-slate-50/50 border-y border-slate-200 relative">
      <div className="w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-14">
          <div className="text-slate-500 font-mono text-xs sm:text-sm mb-2.5">
            Permanent virtual C-suite roster
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
            Eight specialized autonomous officers
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Each ProXtart officer operates with a distinct fiduciary mandate, specialized tools, and persistent memory of your startup context.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All 8 officers' },
              { id: 'core', label: 'Core executive (CEO, CIO, CFO)' },
              { id: 'tech', label: 'Product & tech (CTO, CPO)' },
              { id: 'growth', label: 'Growth & ops (CMO, COO, People)' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as 'all' | 'core' | 'tech' | 'growth')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Officers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5">
          {filteredOfficers.map((officer) => (
            <div
              key={officer.id}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${officer.name}`}
              onClick={() => setSelectedOfficer(officer)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedOfficer(officer);
                }
              }}
              className="bg-white p-5 sm:p-6 rounded-xl flex flex-col justify-between group cursor-pointer border border-slate-200 hover:border-slate-300 transition-colors shadow-2xs relative focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  {/* Real Official Agent Avatar */}
                  <div className="relative">
                    <img
                      src={officer.avatar}
                      alt={officer.name}
                      className="w-12 h-12 rounded-lg object-cover border border-slate-200 shadow-2xs"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
                  </div>

                  <span
                    className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200 font-medium"
                  >
                    {officer.role} • {officer.category}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center justify-between">
                  <span>{officer.name}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400" />
                </h3>
                <div className="text-xs sm:text-sm text-slate-500 font-medium mb-2.5">{officer.designation}</div>
                <p className="text-sm text-slate-600 leading-relaxed font-normal line-clamp-3">
                  {officer.summary}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-100 text-xs font-mono text-slate-500 flex items-center justify-between">
                <span className="truncate">{officer.badge}</span>
                <span className="text-slate-800 font-medium">{officer.level}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Click-to-inspect Modal for Officer Specs */}
        {selectedOfficer && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedOfficer(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150"
          >
            <div className="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-lg relative text-slate-900 max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setSelectedOfficer(null)}
                className="absolute top-4 right-4 p-2 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header with Full Avatar */}
              <div className="flex items-start space-x-4 mb-5">
                <img
                  src={selectedOfficer.avatar}
                  alt={selectedOfficer.name}
                  className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0 shadow-2xs"
                />
                <div className="space-y-1">
                  <div className="flex items-center space-x-2.5">
                    <h3 className="text-xl sm:text-2xl font-semibold text-slate-900">{selectedOfficer.name}</h3>
                    <span
                      className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200 font-medium"
                    >
                      {selectedOfficer.role}
                    </span>
                  </div>
                  <div className="text-sm text-slate-600 font-medium">{selectedOfficer.designation}</div>
                  <div className="text-xs sm:text-sm text-slate-500 flex items-center space-x-1.5">
                    <GraduationCap className="w-4 h-4 text-slate-500 shrink-0" />
                    <span className="truncate">{selectedOfficer.education}</span>
                  </div>
                </div>
              </div>

              {/* Motto Box */}
              <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 text-sm sm:text-base text-blue-900 font-medium italic mb-5 flex items-start space-x-2.5">
                <Quote className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>"{selectedOfficer.motto}"</span>
              </div>

              <div className="space-y-5 text-sm">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-1.5">
                    Fiduciary Mandate
                  </div>
                  <p className="text-slate-700 leading-relaxed font-normal">{selectedOfficer.mandate}</p>
                </div>

                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-2">
                    Core Generated Artifacts
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {selectedOfficer.outputArtifacts.map((art, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 flex items-center space-x-2 text-xs sm:text-sm"
                      >
                        <FileCheck className="w-4 h-4 text-blue-600 shrink-0" />
                        <span className="truncate font-medium">{art}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-2">
                    Autonomous Capabilities
                  </div>
                  <ul className="space-y-2 text-slate-700 leading-relaxed">
                    {selectedOfficer.keyCapabilities.map((cap, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-2">
                    Execution Tools & Dispatch
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedOfficer.tools.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200 font-mono text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-slate-600 font-mono text-xs sm:text-sm">
                  <span>Lens: {selectedOfficer.fiduciaryLens}</span>
                  <span className="text-blue-600 font-semibold">{selectedOfficer.level}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
