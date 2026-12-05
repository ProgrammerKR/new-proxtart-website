import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { saveLaunchSubscriber, isEmailSubscribedLocally } from '../services/db';
import { getAppUrl } from '../utils/navigation';

interface ConversionCtaProps {
  onOpenWaitlist: () => void;
  onShowToast: (message: string) => void;
}

export const ConversionCta: React.FC<ConversionCtaProps> = ({ onOpenWaitlist: _, onShowToast }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      onShowToast('Please enter a valid founder email address.');
      return;
    }

    if (isEmailSubscribedLocally(cleanEmail)) {
      onShowToast(`${cleanEmail} recognized. Directing to setup.`);
      setTimeout(() => {
        window.location.href = getAppUrl(`/signup?email=${encodeURIComponent(cleanEmail)}`);
      }, 700);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await saveLaunchSubscriber({
        email: cleanEmail,
        source: 'bottom_conversion_cta',
      });
      if (res.alreadySubscribed) {
        onShowToast(`Welcome back. Directing to setup.`);
      } else {
        onShowToast(`Workspace initialized for ${cleanEmail}. Directing...`);
      }
      setTimeout(() => {
        window.location.href = getAppUrl(`/signup?email=${encodeURIComponent(cleanEmail)}`);
      }, 800);
    } catch {
      onShowToast(`Initializing workspace for ${cleanEmail}...`);
      setTimeout(() => {
        window.location.href = getAppUrl(`/signup?email=${encodeURIComponent(cleanEmail)}`);
      }, 1000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="early-access" className="py-20 px-4 sm:px-6 lg:px-10 xl:px-12 w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto">
      <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-12 text-center relative overflow-hidden shadow-xs border border-slate-800">
        <div className="relative z-10 max-w-3xl xl:max-w-4xl mx-auto space-y-5">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs sm:text-sm font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>ProXtart 2.0 • Production access</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
            Activate your autonomous executive board
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            Equip your venture with an aligned 8-officer AI council. Start your workspace in 30 seconds with zero credit card required.
          </p>

          {/* Quick Email Form */}
          <form onSubmit={handleSubmit} className="mt-7 flex flex-col sm:flex-row items-center gap-2.5 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter founder email"
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none focus:border-slate-500 transition-colors"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm sm:text-base shrink-0 transition-colors flex items-center justify-center space-x-2 active:scale-[0.98] disabled:opacity-50 cursor-pointer shadow-xs"
            >
              <span>{isSubmitting ? 'Starting...' : 'Get started free'}</span>
            </button>
          </form>

          <div className="pt-2 flex items-center justify-center space-x-4 text-sm text-slate-400">
            <a
              href={getAppUrl('/signup')}
              className="hover:text-white transition-colors cursor-pointer flex items-center space-x-1.5"
            >
              <span>Direct registration</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <span>•</span>
            <a
              href={getAppUrl('/login')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Sign in to workspace &rarr;
            </a>
          </div>

          {/* Guarantee Badges */}
          <div className="pt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-xs sm:text-sm text-slate-400 font-medium">
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-slate-500" />
              <span>Free Starter tier</span>
            </span>
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-slate-500" />
              <span>14-day evaluation</span>
            </span>
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-slate-500" />
              <span>Zero LLM data training</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
