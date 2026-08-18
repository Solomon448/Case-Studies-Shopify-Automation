import React, { useState } from 'react';
import { 
  AlertCircle, 
  CheckCircle, 
  ArrowRight, 
  HelpCircle, 
  Headphones, 
  Compass, 
  ShoppingCart, 
  PackageCheck, 
  Users, 
  Sparkles,
  Zap
} from 'lucide-react';
import { problemSolutions } from '../data/caseStudyData';

export const BusinessChallenge: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(problemSolutions[0].id);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Headphones': return <Headphones className="w-5 h-5" />;
      case 'HelpCircle': return <HelpCircle className="w-5 h-5" />;
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'ShoppingCart': return <ShoppingCart className="w-5 h-5" />;
      case 'PackageCheck': return <PackageCheck className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      default: return <AlertCircle className="w-5 h-5" />;
    }
  };

  const selectedItem = problemSolutions.find(p => p.id === selectedId) || problemSolutions[0];

  return (
    <section id="challenge" className="py-20 md:py-28 bg-[#f5f4ee] border-y border-[#e2e0d8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#111318]" />
            02 / Diagnostic Audit
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-4 leading-tight">
            The Business Challenge
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
            Prior to the system redesign, NOVA WEAR struggled with seven common operational bottlenecks and conversion leaks that drained staff capacity and dampened overall sales efficiency.
          </p>
        </div>

        {/* Problem vs Solution Interactive Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Problem Item Selectors */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#707584] px-2 mb-1 flex items-center justify-between font-bold">
              <span>Identified Friction Leaks</span>
              <span className="text-[11px] sm:text-xs font-normal">Select to inspect</span>
            </div>

            {problemSolutions.map((item, index) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-3.5 sm:p-4 rounded-xl transition-all border flex items-start gap-3.5 min-h-[48px] ${
                    isSelected
                      ? 'bg-white border-[#111318] shadow-md ring-1 ring-[#111318]'
                      : 'bg-[#eeece6]/80 border-[#dedcd4] hover:bg-white/80 hover:border-[#c9c7be]'
                  }`}
                >
                  <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                    isSelected ? 'bg-[#111318] text-white' : 'bg-[#dedcd4] text-[#4b4f5d]'
                  }`}>
                    {getIcon(item.iconName)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] sm:text-xs font-mono text-[#767b8a] font-medium">0{index + 1} / {item.impactArea}</span>
                      <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                        Friction
                      </span>
                    </div>
                    <h3 className={`text-xs sm:text-sm md:text-base font-bold tracking-tight truncate ${isSelected ? 'text-[#111318]' : 'text-[#2e323e]'}`}>
                      {item.problem}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#636877] line-clamp-1 mt-0.5">
                      {item.problemDetail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep-Dive Problem vs Solution Architecture Card */}
          <div className="lg:col-span-7 sticky top-24">
            <div className="bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-7 md:p-8 shadow-sm">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-5 border-b border-[#e5e3dc] mb-5 sm:mb-6">
                <div>
                  <span className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#737887] font-semibold">
                    Impact Focus Area: <strong className="text-[#111318]">{selectedItem.impactArea}</strong>
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold text-[#111318] tracking-tight mt-1">
                    {selectedItem.problem}
                  </h3>
                </div>

                <div className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs sm:text-sm font-mono font-bold">
                  {selectedItem.frictionMetric}
                </div>
              </div>

              {/* Side by Side Problem vs Solution Box */}
              <div className="space-y-4 sm:space-y-5">
                {/* Problem Container */}
                <div className="p-4 sm:p-5 rounded-xl bg-rose-50/50 border border-rose-200/80">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase font-bold text-rose-800 mb-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>The Bottleneck & UX Root Cause</span>
                  </div>
                  <p className="text-xs sm:text-sm md:text-base text-[#2d313d] leading-relaxed">
                    {selectedItem.problemDetail}
                  </p>
                </div>

                {/* Transition Indicator */}
                <div className="flex items-center justify-center">
                  <div className="px-3.5 py-1.5 rounded-full bg-[#f0eee8] text-[#555967] text-xs sm:text-sm font-mono border border-[#dedcd4] flex items-center gap-2 font-semibold">
                    <Zap className="w-3.5 h-3.5 text-amber-600" />
                    <span>Architected Conversion Fix</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Solution Container */}
                <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/60 border border-emerald-200">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase font-bold text-emerald-800 mb-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>The Deployed Automation Solution</span>
                  </div>
                  <h4 className="text-sm sm:text-base md:text-lg font-bold text-[#111318] mb-1.5">
                    {selectedItem.solution}
                  </h4>
                  <p className="text-xs sm:text-sm md:text-base text-[#2e3340] leading-relaxed">
                    {selectedItem.solutionDetail}
                  </p>
                </div>
              </div>

              {/* Bottom Rationale Tag */}
              <div className="mt-6 pt-4 border-t border-[#e5e3dc] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#636877]">
                <span>Strategy: Eliminating manual touchpoints & pre-checkout hesitation</span>
                <span className="font-mono text-[#111318] font-bold">Automated in Shopify + Klaviyo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
