import React from 'react';
import { PRICING_PLANS } from '../data/pricing';
import { Check, ArrowRight, Users, MessageSquare, Briefcase, ShieldCheck } from 'lucide-react';
import { getAppUrl } from '../utils/navigation';

interface PricingProps {
  onOpenWaitlist: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenWaitlist: _ }) => {
  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-10 xl:px-12 w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto">
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto mb-14">
        <div className="text-slate-500 font-mono text-xs sm:text-sm mb-2.5">
          Venture pricing
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
          A fraction of one fractional executive
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
          One fractional executive costs ₹4,00,000/month. ProXtart equips you with 8 specialized autonomous officers starting at ₹0.
        </p>
      </div>

      {/* Pricing Cards Grid (5 Official Plans) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 xl:gap-5 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const price = plan.monthlyPrice;
          const isPro = plan.popular;
          const isEnterprise = plan.id === 'enterprise';
          const planCtaHref = isEnterprise
            ? 'mailto:support@proxtart.com?subject=Enterprise%20Venture%20Inquiry'
            : getAppUrl(`/signup?plan=${plan.id}`);

          return (
            <div
              key={plan.id}
              className={`p-5 sm:p-6 rounded-xl flex flex-col justify-between border relative transition-colors ${
                isPro
                  ? 'border-slate-400 bg-white shadow-2xs'
                  : 'border-slate-200 bg-white shadow-2xs hover:border-slate-300'
              }`}
            >
              {plan.badge && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-slate-700 bg-slate-100 border border-slate-200 font-mono text-xs font-semibold shrink-0 whitespace-nowrap"
                >
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="text-lg sm:text-xl font-semibold text-slate-900">{plan.name}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 leading-snug min-h-[38px] font-normal">{plan.tagline}</p>

                {/* Price Display in INR (₹) */}
                <div className="mt-4 flex items-baseline space-x-1.5">
                  <span className="text-3xl sm:text-4xl font-semibold text-slate-900 font-mono tabular-nums">
                    ₹{price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-500 font-normal">
                    {price === 0 ? '' : '/mo'}
                  </span>
                </div>

                {/* Value Anchor Pill for Pro */}
                {plan.valueAnchor && (
                  <div className="mt-3 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium leading-snug">
                    <span>{plan.valueAnchor.highlight}</span>
                  </div>
                )}

                {/* Limits Snapshot */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs font-mono text-slate-600">
                  <div className="flex items-center space-x-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{plan.sessionCap} sessions</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{plan.chatCap} chats</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{plan.teamSeats} seats</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-slate-800 font-semibold">{plan.workspaces} hub</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2 text-xs sm:text-sm">
                  {plan.features.slice(0, 5).map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-slate-600">
                      <Check className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <span className="leading-snug font-normal">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={planCtaHref}
                className={`mt-6 w-full py-2.5 rounded-lg font-medium text-xs sm:text-sm transition-colors flex items-center justify-center space-x-2 cursor-pointer active:scale-[0.98] ${
                  isPro
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-2xs'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200'
                }`}
              >
                <span>{plan.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          );
        })}
      </div>

      {/* Production Reassurance Banner */}
      <div className="mt-10 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 font-medium">
        <span className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-slate-400" />
          <span>Razorpay gateway (UPI, cards, netbanking)</span>
        </span>
        <span>•</span>
        <span>Switch or cancel plans anytime</span>
        <span>•</span>
        <span>14-day evaluation on paid tiers</span>
      </div>
    </section>
  );
};
