import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Layers, 
  Bot, 
  Layout, 
  BarChart3, 
  Sparkles, 
  CheckCircle2,
  Workflow
} from 'lucide-react';
import { NovaLogo } from './NovaLogo';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', href: '#hero' },
    { label: 'Challenge', href: '#challenge' },
    { label: 'Approach', href: '#approach' },
    { label: 'Customer Journey', href: '#journey' },
    { label: 'Store UX', href: '#store-design' },
    { label: 'Automations', href: '#automations' },
    { label: 'AI System', href: '#ai-system' },
    { label: 'Before & After', href: '#before-after' },
    { label: 'Dashboard', href: '#dashboard' },
    { label: 'Impact', href: '#impact' },
    { label: 'Stack', href: '#tech-stack' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#faf9f6]/95 backdrop-blur-md border-b border-[#e5e3dc] shadow-xs py-2.5 sm:py-3' 
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      {/* Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] bg-[#111318] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand & Logo */}
          <div className="flex items-center gap-3">
            <a href="#hero" className="group">
              <NovaLogo size="sm" subtitleText="STUDIO ARCHIVE" />
            </a>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {navLinks.slice(0, 7).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#484c5a] hover:text-[#111318] hover:bg-[#edebe4] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <div className="h-3.5 w-[1px] bg-[#dcdad0] mx-1" />
            {navLinks.slice(7).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#484c5a] hover:text-[#111318] hover:bg-[#edebe4] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenConsultation}
              id="nav-consultation-btn"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#111318] text-white text-xs sm:text-sm font-semibold hover:bg-[#232733] transition-all shadow-xs hover:shadow-sm min-h-[38px] sm:min-h-[40px] whitespace-nowrap"
            >
              <span>Work With Me</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-[#111318] hover:bg-[#edebe4] transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#faf9f6] border-b border-[#e5e3dc] px-4 pt-3 pb-5 mt-2.5 shadow-xl animate-in fade-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-2 mb-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[#2d313d] hover:bg-[#edebe4] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#e5e3dc] flex flex-col gap-2.5">
            <div className="text-xs text-[#6b6f7b] text-center font-mono">
              Shopify E-Commerce Conversion & Automation System
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 rounded-xl bg-[#111318] text-white text-xs sm:text-sm font-bold text-center flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Book Store Audit / Work With Me</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

