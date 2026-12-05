import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, LogIn } from 'lucide-react';
import { getAppUrl } from '../utils/navigation';

interface NavbarProps {
  onOpenWaitlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWaitlist: _ }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: '8 Officers', href: '#executive-board' },
    { label: 'Deliberation', href: '#boardroom-demo' },
    { label: 'Comparison', href: '#comparison' },
    { label: 'Health Radar', href: '#health-index' },
    { label: 'Runway ROI', href: '#roi-calculator' },
    { label: 'Architecture', href: '#features' },
    { label: 'Proof', href: '#testimonials' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-150 ${scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/90 shadow-2xs'
          : 'bg-white/60 backdrop-blur-sm border-b border-slate-200/50'
        }`}
    >
      <div className="w-full max-w-[1760px] 2xl:max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center space-x-2.5 group cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 p-1.5 flex items-center justify-center transition-colors shadow-2xs group-hover:border-slate-300">
            <img src="/assets/icon.svg" alt="ProXtart Icon" className="w-5 h-5 object-contain" />
          </div>
          <div className="flex items-baseline space-x-1.5">
            <span className="font-semibold text-base sm:text-lg tracking-tight text-slate-900">
              ProXtart
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links - Centered with balanced spacing */}
        <nav className="hidden lg:flex items-center justify-center flex-1 mx-2 lg:mx-4 xl:mx-8 min-w-0">
          <div className="flex items-center gap-0.5 xl:gap-1 2xl:gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-2 xl:px-2.5 2xl:px-3 py-1.5 rounded-lg text-xs xl:text-[13px] 2xl:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Right Action CTAs */}
        <div className="hidden sm:flex items-center space-x-2.5 shrink-0">
          <a
            href={getAppUrl('/login')}
            className="text-xs xl:text-sm font-medium text-slate-700 hover:text-slate-900 px-3 xl:px-3.5 py-2 rounded-lg hover:bg-slate-100 transition-colors flex items-center space-x-1.5 cursor-pointer whitespace-nowrap"
          >
            <LogIn className="w-4 h-4 text-slate-400" />
            <span>Sign in</span>
          </a>
          <a
            href={getAppUrl('/signup')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 xl:px-4 py-2 rounded-lg text-xs xl:text-sm font-medium transition-colors shadow-2xs flex items-center space-x-2 cursor-pointer active:scale-[0.98] whitespace-nowrap"
          >
            <span>Get started free</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-700 border border-slate-200"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-6 py-5 space-y-4 shadow-sm">
          <div className="flex flex-col space-y-2.5 text-xs text-slate-700">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-blue-600 transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col space-y-2">
            <a
              href={getAppUrl('/login')}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-md border border-slate-200 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-slate-400" />
              <span>Sign in to command center</span>
            </a>
            <a
              href={getAppUrl('/signup')}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md text-xs font-medium text-center flex items-center justify-center space-x-2 transition-colors cursor-pointer active:scale-[0.98]"
            >
              <span>Get started free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
