import React, { useState } from 'react';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { LaunchCountdown } from './LaunchCountdown';
import { getAppUrl } from '../utils/navigation';

interface HeroProps {
  onOpenWaitlist: () => void;
  onNotifySuccess?: (email: string, alreadyRegistered?: boolean) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenWaitlist: _, onNotifySuccess }) => {
  const [activeDirectiveIndex, setActiveDirectiveIndex] = useState(0);

  const heroDirectives = [
    {
      title: 'B2B Enterprise Pivot',
      label: 'RACI #891 • Strategic Pivot',
      officer1: { name: 'Alex (CEO)', message: 'Consumer acquisition CAC has reached ₹7,000 vs ₹1,800 LTV. Oliver, evaluate runway impact if we shift engineering to 3 paid enterprise pilots at ₹20,00,000 ARR.' },
      officer2: { name: 'Oliver (CFO)', message: 'Runway extends from 14 to 26 months. Gross margins hold at 82% under mid-market SLA assumptions. Consensus approved.' },
      verdict: 'Consensus: Enterprise Pivot Authorized • 3 Paid Pilots Staged'
    },
    {
      title: 'Runway & Valuation Model',
      label: 'RACI #742 • Capital Allocation',
      officer1: { name: 'Atlas (CIO)', message: 'Series A market benchmark shows 18% MoM growth justifies a ₹90 Crore pre-money cap. Counter the term sheet with a standard SAFE.' },
      officer2: { name: 'Oliver (CFO)', message: 'Cash breakeven reached in 5 months at current burn. Counter-proposal drafted to preserve 4.2% additional founder equity.' },
      verdict: 'Consensus: Counter-Offer SAFE at ₹90 Crore Cap Dispatched'
    },
    {
      title: 'SOC-2 Compliance Spec',
      label: 'RACI #619 • Security Gate',
      officer1: { name: 'Ethan (CTO)', message: 'AWS/Supabase AES-256 verified at rest. Zero data retention active across LLM inference gateways. Tamper-evident audit trail live.' },
      officer2: { name: 'Nova (CPO)', message: 'Added customer-managed data residency toggles and GDPR/DPDP purge button into user settings. Security whitepaper ready for client signature.' },
      verdict: 'Consensus: Tier-1 Security Whitepaper Approved (Enterprise Contract Closed)'
    }
  ];

  const currentDirective = heroDirectives[activeDirectiveIndex];

  return (
    <section className="relative pt-12 pb-20 md:pt-16 md:pb-24 px-4 sm:px-6 lg:px-10 xl:px-12 w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto text-center overflow-hidden">
      {/* Production Live Announcement Tag */}
      <a
        href={getAppUrl('/signup')}
        className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 mb-6 cursor-pointer transition-colors"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        <span>Production release</span>
        <span className="text-slate-300">|</span>
        <span className="text-slate-600">8 autonomous executive officers</span>
        <ArrowRight className="w-4 h-4 text-slate-400" />
      </a>

      {/* Main Headline */}
      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold text-slate-900 tracking-tight leading-[1.08] max-w-5xl mx-auto">
        Start with an idea.{' '}
        <span className="text-slate-700 block mt-2">Scale with an aligned AI executive board</span>
      </h1>

      {/* Subtitle */}
      <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
        ProXtart deploys 8 specialized autonomous officers—CEO, CTO, CFO, CPO, and CMO—that deliberate opposing fiduciary strategies, safeguard runway, and dispatch PRDs to your team.
      </p>

      {/* Production Live Telemetry & Instant Deployment Card */}
      <LaunchCountdown onNotifySuccess={onNotifySuccess || (() => {})} />

      {/* CTAs */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-lg mx-auto">
        <a
          href={getAppUrl('/signup')}
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-base transition-colors active:scale-[0.98] flex items-center justify-center space-x-2 cursor-pointer shadow-xs"
        >
          <span>Get started free</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <a
          href="#boardroom-demo"
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium text-base transition-colors active:scale-[0.98] flex items-center justify-center space-x-2 hover:border-slate-300 cursor-pointer shadow-xs"
        >
          <Play className="w-4 h-4 text-slate-600 fill-slate-600" />
          <span>Simulate boardroom</span>
        </a>
      </div>
      <div className="mt-3 text-center">
        <a
          href={getAppUrl('/login')}
          className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
        >
          Already have a venture? Sign in &rarr;
        </a>
      </div>

      {/* Trust Badges */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-sm font-medium text-slate-600">
        <span className="flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-slate-400" />
          <span>14-day evaluation</span>
        </span>
        <span className="flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-slate-400" />
          <span>Founder sovereign veto</span>
        </span>
        <span className="flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-slate-400" />
          <span>AES-256 zero-retention AI</span>
        </span>
        <span className="flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-slate-400" />
          <span>Linear and GitHub sync</span>
        </span>
      </div>

      {/* Interactive Cockpit Preview Card */}
      <div className="mt-14 relative w-full max-w-6xl xl:max-w-7xl 2xl:max-w-[1560px] mx-auto rounded-xl bg-white border border-slate-200 p-5 sm:p-7 lg:p-8 text-left shadow-xs">
        {/* Cockpit Window Header & Interactive Directive Tabs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 text-xs sm:text-sm">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            </div>
            <span className="text-slate-500 font-mono text-xs sm:text-sm ml-2 hidden sm:inline">
              proxtart-deliberation-chamber.session-842
            </span>
          </div>

          {/* Interactive Directive Toggles */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
            {heroDirectives.map((d, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveDirectiveIndex(idx)}
                className={`px-3 py-1.5 rounded text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeDirectiveIndex === idx
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {d.title}
              </button>
            ))}
          </div>
        </div>

        {/* Cockpit Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
          {/* Left: Active Executive Pulse with Real Avatars */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="text-xs sm:text-sm font-mono text-slate-500 font-medium flex items-center justify-between">
              <span>Executive council</span>
              <span className="text-emerald-600 font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Synchronized
              </span>
            </div>
            <div className="space-y-2">
              {[
                { name: 'Alex', role: 'CEO • Arbitration', avatar: '/avatars/alex.svg' },
                { name: 'Oliver', role: 'CFO • Runway & Margins', avatar: '/avatars/oliver.svg' },
                { name: 'Ethan', role: 'CTO • Architecture', avatar: '/avatars/ethan.svg' },
                { name: 'Nova', role: 'CPO • PRD Dispatch', avatar: '/avatars/nova.svg' }
              ].map((officer) => (
                <div
                  key={officer.name}
                  className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70 flex items-center justify-between text-sm"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={officer.avatar}
                      alt={officer.name}
                      className="w-8 h-8 rounded-md object-cover border border-slate-200 shadow-2xs"
                    />
                    <span className="font-semibold text-slate-900 text-sm sm:text-base">{officer.name}</span>
                  </div>
                  <span className="text-xs font-mono text-slate-500">{officer.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Simulated Deliberation Snippet in Light Clean Protocol Card */}
          <div className="lg:col-span-8 bg-slate-50/50 text-slate-900 rounded-lg p-5 border border-slate-200/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm font-mono text-slate-500 pb-3 border-b border-slate-200/60">
                <span className="text-slate-800 font-medium truncate pr-2">Directive: {currentDirective.title}</span>
                <span className="text-slate-700 bg-white px-2.5 py-1 rounded border border-slate-200 font-medium shrink-0">{currentDirective.label}</span>
              </div>
              <div className="mt-4 space-y-3 text-sm sm:text-base">
                <div className="p-3.5 rounded-lg bg-white border border-slate-200/80 flex items-start space-x-3">
                  <span className="font-mono text-slate-900 font-semibold shrink-0">{currentDirective.officer1.name}:</span>
                  <p className="text-slate-700 leading-relaxed font-normal">
                    "{currentDirective.officer1.message}"
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-white border border-slate-200/80 flex items-start space-x-3">
                  <span className="font-mono text-slate-900 font-semibold shrink-0">{currentDirective.officer2.name}:</span>
                  <p className="text-slate-700 leading-relaxed font-normal">
                    "{currentDirective.officer2.message}"
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
              <div className="flex items-center space-x-2 text-slate-700 font-normal">
                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                <span className="truncate">Executive consensus: <strong className="font-semibold text-slate-900">{currentDirective.verdict}</strong></span>
              </div>
              <a
                href="#boardroom-demo"
                className="text-blue-600 hover:text-blue-700 font-mono text-xs sm:text-sm font-medium shrink-0"
              >
                Inspect chamber &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof Strip: Backed by Founders */}
      <div className="mt-16 pt-10 border-t border-slate-200 w-full max-w-6xl xl:max-w-7xl 2xl:max-w-[1560px] mx-auto">
        <div className="text-xs sm:text-sm font-mono text-slate-500 font-medium mb-5">
          Trusted by founders backed by leading accelerators and seed funds
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 text-sm font-medium text-slate-600">
          <span className="px-3.5 py-1.5 rounded-md bg-white border border-slate-200">Y Combinator Alumni</span>
          <span className="px-3.5 py-1.5 rounded-md bg-white border border-slate-200">Techstars Ventures</span>
          <span className="px-3.5 py-1.5 rounded-md bg-white border border-slate-200">Sequoia Scout</span>
          <span className="px-3.5 py-1.5 rounded-md bg-white border border-slate-200">500 Global</span>
          <span className="px-3.5 py-1.5 rounded-md bg-white border border-slate-200">Antler Global</span>
        </div>
      </div>

      {/* Trust Metrics Grid */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-6xl xl:max-w-7xl 2xl:max-w-[1560px] mx-auto">
        {[
          { label: 'Autonomous roles', value: '8 Officers', sub: 'Fiduciary lenses' },
          { label: 'Capital modeled', value: '₹48 Cr+', sub: 'Runway and burn models' },
          { label: 'PRDs synthesized', value: '4,200+', sub: 'Linear and GitHub sync' },
          { label: 'Operational uptime', value: '99.98%', sub: 'High availability' }
        ].map((metric) => (
          <div
            key={metric.label}
            className="p-5 sm:p-6 rounded-xl bg-white border border-slate-200 text-center transition-colors hover:border-slate-300"
          >
            <div className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 font-mono tabular-nums">
              {metric.value}
            </div>
            <div className="text-sm sm:text-base font-semibold text-slate-800 mt-1.5">{metric.label}</div>
            <div className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">{metric.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
