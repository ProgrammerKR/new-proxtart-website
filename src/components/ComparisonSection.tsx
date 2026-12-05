import React from 'react';
import { Check, X, ArrowRight } from 'lucide-react';
import { getAppUrl } from '../utils/navigation';

interface ComparisonProps {
  onOpenWaitlist: () => void;
}

export const ComparisonSection: React.FC<ComparisonProps> = ({ onOpenWaitlist: _ }) => {
  const comparisonRows = [
    {
      feature: 'Fiduciary Perspectives',
      chatbots: 'Single persona, answers whatever is asked without pushback',
      fractional: '1 human executive in isolation (e.g. only CFO or only CTO)',
      proxtart: '8 specialized autonomous officers actively debating opposing fiduciary mandates',
      highlight: true
    },
    {
      feature: 'Institutional Venture Memory',
      chatbots: 'Stateless. Forgets cap table, past PRDs & code context across sessions',
      fractional: 'Slow manual onboarding; context lost when fractional consultant departs',
      proxtart: '12-sphere persistent memory graph across cap table, codebase, and team velocity',
      highlight: true
    },
    {
      feature: 'Execution & Backlog Dispatch',
      chatbots: 'Text prompts only. Founder must manually copy-paste into tools',
      fractional: 'Prepares slide decks or documents asynchronously over weeks',
      proxtart: 'Auto-generates PRDs with Gherkin criteria & dispatches straight to Linear & GitHub',
      highlight: true
    },
    {
      feature: 'Availability & Turnaround Time',
      chatbots: 'Instant but superficial and unvetted',
      fractional: '5 to 10 hours/week, 3-5 business days latency on requests',
      proxtart: '24/7/365 real-time continuous deliberation and telemetry diagnostics',
      highlight: false
    },
    {
      feature: 'Monthly Venture Cost',
      chatbots: '₹1,600 - ₹16,000 / month (unaligned generic tool)',
      fractional: '₹4,00,000 - ₹12,00,000 / month per individual executive',
      proxtart: '₹0 - ₹2,499 / month for the entire 8-officer C-Suite',
      highlight: true
    },
    {
      feature: 'Data Sovereignty & Security',
      chatbots: 'Consumer terms may retain conversation data for model training',
      fractional: 'Risk of consultant sharing domain insights across competing portfolios',
      proxtart: 'Enterprise zero-training agreements, AES-256 encrypted, strict Founder Veto',
      highlight: false
    }
  ];

  return (
    <section id="comparison" className="py-20 px-4 sm:px-6 lg:px-10 xl:px-12 w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto">
      <div className="text-center max-w-4xl mx-auto mb-14">
        <div className="text-slate-500 font-mono text-xs sm:text-sm mb-2.5">
          Strategic comparison
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
          Why founders choose ProXtart
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          How an aligned, autonomous 8-officer AI council compares to single-prompt chatbots and fractional human executives.
        </p>
      </div>

      {/* Comparison Table Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-sm font-semibold text-slate-700">
                <th className="py-4 px-6 sm:w-1/4">Evaluation vector</th>
                <th className="py-4 px-6 sm:w-1/4 text-slate-500 font-medium">Generic chatbots</th>
                <th className="py-4 px-6 sm:w-1/4 text-slate-500 font-medium">Fractional executives</th>
                <th className="py-4 px-6 sm:w-1/4 bg-slate-100/60 text-slate-900 border-l border-r border-slate-200 font-semibold">
                  ProXtart AI executive board
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900">
                    {row.feature}
                  </td>
                  <td className="py-4 px-6 text-slate-500 leading-relaxed font-normal">
                    <div className="flex items-start space-x-2.5">
                      <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{row.chatbots}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-500 leading-relaxed font-normal">
                    <div className="flex items-start space-x-2.5">
                      <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{row.fractional}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 bg-slate-50/40 border-l border-r border-slate-200 font-medium text-slate-900 leading-relaxed">
                    <div className="flex items-start space-x-2.5">
                      <Check className="w-4 h-4 text-slate-800 shrink-0 mt-0.5" />
                      <span>{row.proxtart}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom CTA Strip inside table */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm sm:text-base text-slate-700 font-medium">
            Test the full 8-officer C-Suite for 14 days without long-term commitment.
          </div>
          <a
            href={getAppUrl('/signup')}
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors flex items-center space-x-2 active:scale-[0.98] shrink-0 cursor-pointer shadow-xs"
          >
            <span>Start evaluation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
