import React, { useState } from 'react';
import { Clock, Calendar, ArrowRight, TrendingUp, Check, IndianRupee } from 'lucide-react';
import { getAppUrl } from '../utils/navigation';

interface RoiCalculatorProps {
  onOpenWaitlist?: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenWaitlist: _ }) => {
  const [monthlyBurn, setMonthlyBurn] = useState(250000);
  const [teamSize, setTeamSize] = useState(4);
  const [execHours, setExecHours] = useState(20);

  // Calculation formulas in INR
  const totalHoursSavedMonth = Math.round(teamSize * (execHours * 0.45) * 4.2);
  // Average executive hour cost in India / SE Asia SaaS: ₹3,200/hr
  const monthlyExecutiveSavings = Math.round(totalHoursSavedMonth * 3200);
  const runwayExtension = ((monthlyExecutiveSavings / (monthlyBurn || 1)) * 3.8).toFixed(1);
  const annualSavings = monthlyExecutiveSavings * 12;

  const setPreset = (burn: number, team: number, hours: number) => {
    setMonthlyBurn(burn);
    setTeamSize(team);
    setExecHours(hours);
  };

  return (
    <section id="roi-calculator" className="py-20 px-4 sm:px-6 lg:px-10 xl:px-12 w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto">
      <div className="rounded-xl p-6 sm:p-8 border border-slate-200 relative bg-white shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
          {/* Left: Interactive Controls */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="text-slate-500 font-mono text-xs sm:text-sm mb-2">
                Empirical runway and savings model
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
                Calculate your capital and time ROI
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                Estimate capital and runway preserved by offloading PRD authoring, financial sensitivity models, and technical architectural specs to ProXtart.
              </p>

              {/* Quick Preset Stage Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-sm text-slate-500 mr-1 font-medium">Presets:</span>
                <button
                  type="button"
                  onClick={() => setPreset(100000, 1, 15)}
                  className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 cursor-pointer"
                >
                  Solo founder (₹1L burn)
                </button>
                <button
                  type="button"
                  onClick={() => setPreset(250000, 4, 20)}
                  className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 cursor-pointer"
                >
                  Pre-seed (₹2.5L burn)
                </button>
                <button
                  type="button"
                  onClick={() => setPreset(600000, 8, 25)}
                  className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 cursor-pointer"
                >
                  Seed scale (₹6L burn)
                </button>
              </div>
            </div>

            {/* Sliders Box */}
            <div className="space-y-6 bg-slate-50/70 p-6 rounded-xl border border-slate-200">
              {/* Slider 1: Monthly Burn */}
              <div>
                <div className="flex items-center justify-between text-sm sm:text-base font-semibold mb-2">
                  <span className="text-slate-800">Monthly venture cash burn</span>
                  <span className="font-mono text-slate-900 font-semibold text-sm sm:text-base tabular-nums">
                    ₹{monthlyBurn.toLocaleString('en-IN')}/mo
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="1500000"
                  step="25000"
                  value={monthlyBurn}
                  onChange={(e) => setMonthlyBurn(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs font-mono text-slate-400 mt-1.5">
                  <span>₹50k</span>
                  <span>₹7.5L</span>
                  <span>₹15L</span>
                </div>
              </div>

              {/* Slider 2: Team Size */}
              <div>
                <div className="flex items-center justify-between text-sm sm:text-base font-semibold mb-2">
                  <span className="text-slate-800">Founders & key leads (headcount)</span>
                  <span className="font-mono text-slate-900 font-semibold text-sm sm:text-base tabular-nums">
                    {teamSize} members
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs font-mono text-slate-400 mt-1.5">
                  <span>1 founder</span>
                  <span>10 members</span>
                  <span>20 members</span>
                </div>
              </div>

              {/* Slider 3: Hours Spent on Exec Work */}
              <div>
                <div className="flex items-center justify-between text-sm sm:text-base font-semibold mb-2">
                  <span className="text-slate-800">Weekly strategic / PRD / planning</span>
                  <span className="font-mono text-slate-900 font-semibold text-sm sm:text-base tabular-nums">
                    {execHours} hrs/wk
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="40"
                  step="5"
                  value={execHours}
                  onChange={(e) => setExecHours(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs font-mono text-slate-400 mt-1.5">
                  <span>5 hrs</span>
                  <span>20 hrs</span>
                  <span>40 hrs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Dynamic Output Dashboard */}
          <div className="lg:col-span-5 bg-white text-slate-900 p-5 rounded-lg border border-slate-200 space-y-4 shadow-2xs relative">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <span className="text-xs sm:text-sm font-mono text-slate-500 font-medium">
                Synthesized ROI metrics
              </span>
              <span className="text-xs sm:text-sm font-mono px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-medium flex items-center space-x-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-slate-600" />
                <span>Annualized ROI: ~140x</span>
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-600 mb-2 font-medium">
                  <div className="p-1 rounded bg-white border border-slate-200 text-slate-700">
                    <IndianRupee className="w-3.5 h-3.5" />
                  </div>
                  <span>Estimated monthly executive savings</span>
                </div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 font-mono tabular-nums tracking-tight">
                  ₹{monthlyExecutiveSavings.toLocaleString('en-IN')}
                  <span className="text-sm font-sans font-normal text-slate-500 ml-2">/mo</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-700 font-medium mt-3 flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 w-fit">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Preserves ₹{annualSavings.toLocaleString('en-IN')}/yr</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-600 mb-1.5 font-medium">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span>Hours reclaimed</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-semibold text-slate-900 font-mono tabular-nums">
                    {totalHoursSavedMonth} hrs
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">per month</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-slate-600 mb-1.5 font-medium">
                    <Calendar className="w-4 h-4 text-slate-500" />
                    <span>Runway extended</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-semibold text-slate-900 font-mono tabular-nums">
                    +{runwayExtension} mos
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">additional runway</div>
                </div>
              </div>
            </div>

            {/* Comparative Breakdown Visual in INR */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm space-y-2 font-mono">
              <div className="flex justify-between text-slate-500">
                <span>Traditional 3 execs:</span>
                <span className="line-through">₹6,00,000/mo</span>
              </div>
              <div className="flex justify-between items-center text-slate-900 font-semibold pt-1.5 border-t border-slate-200">
                <span>ProXtart Pro suite:</span>
                <span className="text-slate-900 text-sm font-mono font-semibold">₹2,499/mo</span>
              </div>
            </div>

            <a
              href={getAppUrl('/signup?plan=pro')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg text-sm sm:text-base flex items-center justify-center space-x-2 transition-colors active:scale-[0.98] cursor-pointer shadow-xs"
            >
              <span>Get Pro suite</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
