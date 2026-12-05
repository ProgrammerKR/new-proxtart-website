import React from 'react';
import { TrendingUp } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const caseStudies = [
    {
      ventureType: 'Early Stage B2B SaaS',
      domain: 'Fintech & Payments',
      deployment: '8-Officer Swarm Deployment',
      avatar: 'FS',
      avatarColor: 'bg-blue-100 text-blue-700 border-blue-200',
      metric: '+8.4 Months Runway Extended',
      badge: 'Runway Optimization',
      finding:
        'Multi-agent financial sensitivity modeling by Oliver (CFO) and Alex (CEO) identified burn rate leakage in premature headcounts, automating technical specifications and sprint dispatch directly into Linear.',
      verification: 'Verified Multi-Agent Audit'
    },
    {
      ventureType: 'AI Developer Platform',
      domain: 'Infrastructure & Tooling',
      deployment: 'Autonomous PRD & Architecture Engine',
      avatar: 'DP',
      avatarColor: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      metric: '18 PRDs Synthesized & Dispatched',
      badge: 'Engineering Velocity',
      finding:
        'Ethan (CTO) and Nova (CPO) generated complete system design RFCs and Gherkin acceptance criteria, synchronizing tasks with GitHub issues and reducing founder spec overhead by 25+ hours weekly.',
      verification: 'Verified CI/CD & Linear Sync'
    },
    {
      ventureType: 'Enterprise Cloud Security',
      domain: 'SOC-2 & Governance',
      deployment: 'Legal & Compliance Guardian',
      avatar: 'CS',
      avatarColor: 'bg-purple-100 text-purple-700 border-purple-200',
      metric: 'Delaware C-Corp & SOC-2 Validated',
      badge: 'Enterprise Governance',
      finding:
        'Sophia (CLO) structured statutory ESOP rules, PIIA assignment clauses, and enterprise security control frameworks, passing external auditor diligence in 48 hours.',
      verification: 'Verified Compliance Protocol'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-slate-50/50 border-y border-slate-200 relative">
      <div className="w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-14">
          <div className="text-slate-500 font-mono text-xs sm:text-sm mb-2.5">
            Empirical benchmarks
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
            Measured performance across operating vectors
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Operational telemetry and verified milestones achieved by founders using the ProXtart executive engine.
          </p>
        </div>

        {/* 3 Case Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 xl:gap-6">
          {caseStudies.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-7 rounded-xl border border-slate-200 shadow-2xs transition-colors flex flex-col justify-between"
            >
              <div>
                {/* Metric Pill */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs sm:text-sm font-mono px-3 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200 flex items-center space-x-1.5 font-semibold">
                    <TrendingUp className="w-3.5 h-3.5 text-slate-500" />
                    <span>{t.metric}</span>
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Verified metric</span>
                </div>

                {/* Finding Text */}
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                  "{t.finding}"
                </p>
              </div>

              {/* Deployment & Verification Info */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-9 h-9 rounded-lg ${t.avatarColor} border font-medium text-xs sm:text-sm flex items-center justify-center font-mono shadow-2xs`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm sm:text-base text-slate-900">{t.ventureType}</div>
                    <div className="text-xs sm:text-sm text-slate-500 font-normal">{t.domain}</div>
                  </div>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-50 text-slate-600 border border-slate-200">
                  {t.verification}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
