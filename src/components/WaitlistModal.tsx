import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { saveLaunchSubscriber, isEmailSubscribedLocally } from '../services/db';
import { getAppUrl } from '../utils/navigation';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string, alreadyRegistered?: boolean) => void;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [stage, setStage] = useState('Seed');
  const [ventureName, setVentureName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return;

    if (isEmailSubscribedLocally(cleanEmail)) {
      onSuccess(cleanEmail, true);
      onClose();
      window.location.href = getAppUrl(
        `/signup?email=${encodeURIComponent(cleanEmail)}&venture=${encodeURIComponent(ventureName)}&stage=${encodeURIComponent(stage)}`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await saveLaunchSubscriber({
        email: cleanEmail,
        ventureName,
        stage,
        source: 'production_deploy_modal',
      });
      if (res.alreadySubscribed) {
        onSuccess(cleanEmail, true);
      } else {
        onSuccess(cleanEmail, false);
      }
      setTimeout(() => {
        window.location.href = getAppUrl(
          `/signup?email=${encodeURIComponent(cleanEmail)}&venture=${encodeURIComponent(ventureName)}&stage=${encodeURIComponent(stage)}`
        );
      }, 500);
    } catch (err) {
      console.warn('Database registration warning:', err);
      onSuccess(cleanEmail, false);
      setTimeout(() => {
        window.location.href = getAppUrl(
          `/signup?email=${encodeURIComponent(cleanEmail)}&venture=${encodeURIComponent(ventureName)}&stage=${encodeURIComponent(stage)}`
        );
      }, 500);
    } finally {
      setIsSubmitting(false);
      onClose();
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-lg relative text-slate-900">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2.5 mb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-mono text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Immediate provisioning</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
            Launch your venture command center
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto font-normal">
            Direct access to your 8-officer autonomous AI executive team. Deliberate strategy, simulate capital runway, and dispatch PRDs.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Founder email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Startup or company name
            </label>
            <input
              type="text"
              value={ventureName}
              onChange={(e) => setVentureName(e.target.value)}
              placeholder="e.g. Acme Tech"
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Current venture stage</label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-slate-400 transition-colors"
            >
              <option value="Idea/Validation">Idea & Validation Phase</option>
              <option value="Pre-seed">Pre-Seed / Angel Backed</option>
              <option value="Seed">Seed Stage (Early Traction)</option>
              <option value="Series A">Series A / Scaling</option>
              <option value="Bootstrapped">Bootstrapped / Profitable</option>
              <option value="Venture Studio">Venture Studio / Agency</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg text-sm sm:text-base transition-colors flex items-center justify-center space-x-2 active:scale-[0.98] disabled:opacity-60 cursor-pointer shadow-xs"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-200" />
                <span>Provisioning workspace...</span>
              </>
            ) : (
              <>
                <span>Start command center</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Security & Guarantee Notice */}
        <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-center text-xs sm:text-sm text-slate-500 space-x-2 font-medium">
          <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0" />
          <span>14-day evaluation • No credit card required • Zero model training</span>
        </div>
      </div>
    </div>
  );
};
