import React, { useState } from 'react';
import { SCENARIOS } from '../data/deliberations';
import { CheckCircle2, Scale } from 'lucide-react';

export const DeliberationArena: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState<'b2b' | 'fundraise' | 'security'>('b2b');
  const scenario = SCENARIOS[activeScenarioId];

  return (
    <section id="boardroom-demo" className="py-20 px-4 sm:px-6 lg:px-10 xl:px-12 w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto relative">
      {/* Section Header */}
      <div className="text-center max-w-4xl mx-auto mb-14">
        <div className="text-slate-500 font-mono text-xs sm:text-sm mb-2.5">
          Autonomous multi-agent deliberation
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
          Watch 8 officers solve real founder dilemmas
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          ProXtart officers debate opposing fiduciary positions in an adversarial consensus chamber before presenting strategic roadmaps.
        </p>

        {/* Scenario Switcher Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {Object.values(SCENARIOS).map((s) => {
            const isSelected = s.id === activeScenarioId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveScenarioId(s.id as 'b2b' | 'fundraise' | 'security')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center space-x-2.5 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <span>{s.title}</span>
                <span
                  className={`text-xs font-mono px-2 py-0.5 rounded ${
                    isSelected ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {s.tag}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Deliberation Chamber Container */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        {/* Chamber Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 bg-slate-50/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="text-slate-700 font-mono text-xs sm:text-sm font-medium">
                Directive chamber
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500 font-mono text-xs sm:text-sm">Scenario #{scenario.id}</span>
            </div>
            <p className="mt-1.5 text-base sm:text-lg font-semibold text-slate-900">{scenario.context}</p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <span className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-mono flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Full consensus active</span>
            </span>
          </div>
        </div>

        {/* Turn-by-Turn Dialogue Stream with Real Avatars */}
        <div className="p-5 sm:p-7 space-y-4 max-h-[580px] overflow-y-auto bg-slate-50/30">
          {scenario.dialogues.map((d, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 transition-colors flex flex-col sm:flex-row items-start space-y-3 sm:space-y-0 sm:space-x-4"
            >
              {/* Agent Official Avatar */}
              <div className="relative shrink-0">
                <img
                  src={d.avatar}
                  alt={d.agent}
                  className="w-12 h-12 rounded-lg object-cover border border-slate-200 shadow-2xs"
                />
                <span className="absolute -bottom-1 -right-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-white font-medium">
                  {d.role}
                </span>
              </div>

              {/* Message Content */}
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-semibold text-slate-900 text-base">{d.agent}</span>
                  <span
                    className="text-xs font-mono px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200/80"
                  >
                    {d.role} • {d.focusArea}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                  {d.message}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Synthesized Consensus Verdict Footer */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200">
          <div className="flex items-start space-x-3.5">
            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 shrink-0 mt-0.5">
              <Scale className="w-4 h-4" />
            </div>
            <div className="space-y-2.5 flex-1">
              <div className="flex items-center space-x-2.5">
                <span className="text-xs sm:text-sm font-mono text-slate-700 font-semibold">
                  Synthesized boardroom consensus
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                  Approved
                </span>
              </div>
              <p className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed">
                {scenario.consensusVerdict}
              </p>

              {/* Action Items List */}
              <div className="pt-2">
                <div className="text-xs sm:text-sm font-mono text-slate-500 font-medium mb-2">Automated action items:</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {scenario.actionItems.map((item, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 font-medium flex items-center space-x-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
