import React, { useState } from 'react';
import { 
  XCircle, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Clock, 
  TrendingUp, 
  Sliders,
  AlertTriangle
} from 'lucide-react';
import { beforeAfterItems } from '../data/caseStudyData';

export const BeforeVsAfter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'split' | 'before' | 'after'>('split');

  return (
    <section id="before-after" className="py-20 md:py-28 bg-[#f5f4ee] border-y border-[#e2e0d8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#111318]" />
              08 / Transformation Blueprint
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-4 leading-tight">
              Before vs. After Comparison
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
              A high-contrast audit contrasting legacy manual friction with the automated, high-converting architecture.
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center bg-white p-1.5 rounded-2xl border border-[#dedcd4] shadow-xs">
            <button
              onClick={() => setActiveTab('split')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[40px] ${
                activeTab === 'split' ? 'bg-[#111318] text-white' : 'text-[#4e5261] hover:text-[#111318]'
              }`}
            >
              Side-by-Side View
            </button>
            <button
              onClick={() => setActiveTab('before')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[40px] ${
                activeTab === 'before' ? 'bg-rose-700 text-white' : 'text-[#4e5261] hover:text-[#111318]'
              }`}
            >
              Before Only
            </button>
            <button
              onClick={() => setActiveTab('after')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[40px] ${
                activeTab === 'after' ? 'bg-emerald-700 text-white' : 'text-[#4e5261] hover:text-[#111318]'
              }`}
            >
              After (Automated)
            </button>
          </div>
        </div>

        {/* Disclaimer Banner */}
        <div className="mb-8 p-4 rounded-xl bg-[#eeece6] border border-[#dcdad0] flex items-center justify-between gap-3 text-xs sm:text-sm text-[#525666] font-mono">
          <div className="flex items-center gap-2 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
            <span>Illustrative comparison representing projected operational efficiency and conversion opportunities.</span>
          </div>
          <span className="hidden sm:inline text-[#767b8a] font-bold">Demo Case Study Standards</span>
        </div>

        {/* 5 Comparison Cards */}
        <div className="space-y-4 sm:space-y-5">
          {beforeAfterItems.map((item, idx) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-7 md:p-8 shadow-xs hover:shadow-md transition-all"
            >
              {/* Category Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#eeece6] mb-5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#737887]">0{idx + 1} /</span>
                  <h3 className="font-display font-extrabold text-base sm:text-lg md:text-xl text-[#111318]">
                    {item.area}
                  </h3>
                </div>

                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs sm:text-sm font-mono font-bold">
                  {item.projectedOpportunity}
                </span>
              </div>

              {/* Grid: Before vs After */}
              <div className={`grid ${activeTab === 'split' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-5 sm:gap-6 items-stretch`}>
                {/* BEFORE CONTAINER */}
                {(activeTab === 'split' || activeTab === 'before') && (
                  <div className="p-4 sm:p-5 rounded-xl bg-[#faf8f5] border border-rose-200/70 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase font-bold text-rose-800 mb-2">
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>Legacy State (Manual / Unoptimized)</span>
                      </div>
                      <h4 className="font-bold text-sm sm:text-base text-[#111318] mb-1.5">
                        {item.before.title}
                      </h4>
                      <p className="text-xs sm:text-sm md:text-base text-[#525666] leading-relaxed">
                        {item.before.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-rose-100 text-xs sm:text-sm font-mono text-rose-900 flex items-start gap-1.5 font-medium">
                      <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span><strong>Bottleneck:</strong> {item.before.bottleneck}</span>
                    </div>
                  </div>
                )}

                {/* AFTER CONTAINER */}
                {(activeTab === 'split' || activeTab === 'after') && (
                  <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/50 border border-emerald-200 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase font-bold text-emerald-800 mb-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Engineered State (Automated & CRO-Tuned)</span>
                      </div>
                      <h4 className="font-bold text-sm sm:text-base text-[#111318] mb-1.5">
                        {item.after.title}
                      </h4>
                      <p className="text-xs sm:text-sm md:text-base text-[#2c313e] leading-relaxed">
                        {item.after.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-emerald-200 text-xs sm:text-sm font-mono text-emerald-900 flex items-start gap-1.5 font-medium">
                      <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Automation:</strong> {item.after.automation}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
