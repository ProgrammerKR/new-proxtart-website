import React from 'react';
import { Mail } from 'lucide-react';
import { getAppUrl } from '../utils/navigation';

interface FooterProps {
  onOpenWaitlist?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWaitlist: _ }) => {
  return (
    <footer className="border-t border-slate-200/90 bg-white py-14 px-4 sm:px-6 lg:px-10 xl:px-12 text-sm text-slate-500">
      <div className="w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Brand & Parent identity */}
        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3.5">
          <div className="flex items-center space-x-2.5">
            <img src="/assets/icon.svg" alt="ProXtart Icon" className="w-5 h-5" />
            <span className="font-semibold text-slate-900 text-base">ProXtart</span>
          </div>
          <span className="hidden sm:inline text-slate-300">|</span>
          <span className="text-xs sm:text-sm text-slate-500">
            Powered by <strong className="text-slate-700 font-medium">ProXentix India Pvt. Ltd.</strong>
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs sm:text-sm font-medium text-slate-600">
          <a href="#executive-board" className="hover:text-blue-600 transition-colors">
            8 Officers
          </a>
          <a href="#boardroom-demo" className="hover:text-blue-600 transition-colors">
            Deliberation Chamber
          </a>
          <a href="#health-index" className="hover:text-blue-600 transition-colors">
            Health Radar
          </a>
          <a href="#pricing" className="hover:text-blue-600 transition-colors">
            Pricing
          </a>
          <a href="#faq" className="hover:text-blue-600 transition-colors">
            Security & FAQ
          </a>
          <a
            href="mailto:support@proxtart.com"
            className="hover:text-blue-600 transition-colors flex items-center gap-1.5"
          >
            <Mail className="w-4 h-4 text-blue-600" />
            <span>support@proxtart.com</span>
          </a>
          <div className="flex items-center space-x-1.5 text-slate-600 font-mono text-xs font-normal">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Production live</span>
          </div>
          <a
            href={getAppUrl('/login')}
            className="hover:text-slate-900 transition-colors font-medium"
          >
            Sign in
          </a>
          <a
            href={getAppUrl('/signup')}
            className="text-blue-600 hover:text-blue-700 font-semibold transition-colors flex items-center space-x-1"
          >
            <span>Get started free &rarr;</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="text-xs text-slate-400 font-mono">
          &copy; {new Date().getFullYear()} ProXentix. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
