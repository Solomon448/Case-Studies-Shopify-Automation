import React from 'react';
import { 
  Search, 
  Sliders, 
  Cpu, 
  LineChart, 
  Check, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { approachSteps } from '../data/caseStudyData';

export const MyApproach: React.FC = () => {
  const getStepIcon = (step: string) => {
    switch (step) {
      case '01': return <Search className="w-5 h-5" />;
      case '02': return <Sliders className="w-5 h-5" />;
      case '03': return <Cpu className="w-5 h-5" />;
      case '04': return <LineChart className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="approach" className="py-20 md:py-28 bg-[#faf9f6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#111318]" />
            03 / Strategic Framework
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-4 leading-tight">
            My 4-Step Strategic Approach
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
            Rather than making arbitrary visual tweaks, every recommendation followed a rigorous engineering methodology to maximize conversion velocity and automate manual operations.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative">
          {approachSteps.map((step, index) => (
            <div
              key={step.step}
              className="bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-[#111318] hover:shadow-md transition-all group"
            >
              <div>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#111318] group-hover:text-indigo-600 transition-colors">
                    {step.step}
                  </span>
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#f0eee8] text-[#111318] flex items-center justify-center group-hover:bg-[#111318] group-hover:text-white transition-all shrink-0">
                    {getStepIcon(step.step)}
                  </div>
                </div>

                {/* Step Title & Tagline */}
                <h3 className="text-lg sm:text-xl font-display font-extrabold text-[#111318] tracking-tight mb-1">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-indigo-700 mb-3 font-mono">
                  {step.tagline}
                </p>

                {/* Step Description */}
                <p className="text-xs sm:text-sm text-[#525666] leading-relaxed mb-5">
                  {step.description}
                </p>

                {/* Deliverables List */}
                <div className="space-y-2 pt-4 border-t border-[#e8e6de]">
                  <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#737887] font-bold">Key Deliverables:</div>
                  {step.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#2b2f3d]">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Levers Chips */}
              <div className="mt-5 sm:mt-6 pt-4 border-t border-[#f0eee8] flex flex-wrap gap-1.5">
                {step.keyLevers.map((lever, lIdx) => (
                  <span
                    key={lIdx}
                    className="px-2.5 py-1 rounded-md bg-[#f3f2eb] text-[#555968] text-[10px] sm:text-xs font-mono border border-[#e4e2da] font-medium"
                  >
                    {lever}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Process Continuity Banner */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-5 rounded-2xl bg-[#f0eee8] border border-[#dedcd4] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#525666]">
          <div className="flex items-center gap-2 font-semibold text-[#111318]">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            <span>End-to-End Execution: From initial diagnostic audit to live Shopify deployment and telemetry.</span>
          </div>
          <span className="font-mono text-[#737887] font-bold">Framework Duration: 3–4 Weeks Implementation</span>
        </div>
      </div>
    </section>
  );
};
