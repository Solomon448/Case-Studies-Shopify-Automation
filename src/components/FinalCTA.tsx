import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Zap, 
  CheckCircle2, 
  Layers, 
  Bot, 
  ShieldCheck,
  Mail,
  ExternalLink,
  ChevronUp
} from 'lucide-react';
import { NovaLogo } from './NovaLogo';

interface FinalCTAProps {
  onOpenConsultation: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenConsultation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="py-20 md:py-28 bg-[#111318] text-white relative overflow-hidden">
      {/* Background Subtle Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(#2b3245_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-indigo-500/10 blur-3xl pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Block */}
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#222735] text-amber-300 text-xs sm:text-sm font-mono border border-[#353d52] font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>Ready to scale with zero operational bloat?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
            Have an e-commerce process that is still too manual?
          </h2>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Let's turn your Shopify store into a smarter, more automated customer journey.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={onOpenConsultation}
              id="final-work-with-me-btn"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-[#111318] text-sm sm:text-base font-bold hover:bg-amber-300 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg min-h-[48px]"
            >
              <span>Work With Me</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#journey"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#222735] text-white text-sm sm:text-base font-semibold border border-[#353d52] hover:bg-[#2c3345] transition-all min-h-[48px]"
            >
              <Layers className="w-4 h-4 text-slate-400" />
              <span>Review Journey Map</span>
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs sm:text-sm text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Shopify Plus & Liquid Mastery</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Klaviyo & Make.com Architect</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Human-in-the-Loop Safe AI</span>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar with Required Concept Disclaimer */}
        <div className="pt-10 border-t border-[#252b3a] flex flex-col md:flex-row items-center justify-between gap-6 text-xs sm:text-sm text-slate-400">
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <NovaLogo variant="light" size="sm" subtitleText="STUDIO ARCHIVE" />
              <span className="text-[10px] sm:text-xs font-mono px-2 py-0.5 rounded bg-[#222735] text-slate-300 border border-[#333a4d] font-bold">
                PORTFOLIO EDITION
              </span>
            </div>
            {/* MANDATORY DISCLAIMER AS REQUESTED */}
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl leading-relaxed">
              Concept project created to demonstrate my approach to Shopify e-commerce automation, conversion optimization and AI-powered customer journeys.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-[#222735] text-slate-300 hover:text-white hover:bg-[#2f364a] transition-colors flex items-center gap-2 text-xs sm:text-sm font-mono font-bold min-h-[44px]"
            >
              <span>Back to Top</span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
