import React from 'react';
import { 
  UserCheck, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Bot, 
  TrendingUp, 
  Sliders, 
  ArrowRight,
  ShieldCheck,
  Award,
  Zap
} from 'lucide-react';
import { consultantServices } from '../data/caseStudyData';

interface MyRoleProps {
  onOpenConsultation: () => void;
}

export const MyRole: React.FC<MyRoleProps> = ({ onOpenConsultation }) => {
  return (
    <section id="role" className="py-20 md:py-28 bg-[#f5f4ee] border-t border-[#e2e0d8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#111318]" />
              12 / Specialist Profile & Execution
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-4 leading-tight">
              My Role & Consulting Capabilities
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
              I partner with high-growth Shopify founders and e-commerce managers as an end-to-end Conversion & Automation Architect — translating operational bottlenecks into automated revenue engines.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111318] text-white text-xs sm:text-sm font-semibold hover:bg-[#232733] transition-all shadow-xs min-h-[44px]"
          >
            <span>Inquire for Your Store</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 6 Core Competencies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {consultantServices.map((service, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-[#111318] hover:shadow-md transition-all group min-h-[260px]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-lg bg-[#f0eee8] text-[#111318] flex items-center justify-center font-mono font-bold text-xs sm:text-sm group-hover:bg-[#111318] group-hover:text-white transition-all">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] sm:text-xs font-mono uppercase text-[#737887] font-semibold">Core Service</span>
                </div>

                <h3 className="text-lg sm:text-xl font-display font-extrabold text-[#111318] tracking-tight mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#525666] leading-relaxed mb-4">
                  {service.description}
                </p>

                <div className="space-y-2.5 pt-3 border-t border-[#f0eee8]">
                  {service.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#2c303d]">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-[#f0eee8] text-xs font-mono text-indigo-700 font-bold flex items-center justify-between">
                <span>Available for Q3/Q4 Projects</span>
                <span>Audit & Build →</span>
              </div>
            </div>
          ))}
        </div>

        {/* Engagement Model Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#dedcd4] shadow-xs flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl space-y-1.5">
            <div className="text-xs sm:text-sm font-mono uppercase font-bold text-emerald-800">
              Engagement Philosophy
            </div>
            <h4 className="text-xl sm:text-2xl font-display font-extrabold text-[#111318]">
              Strategy + Hands-On Implementation (No Fluff)
            </h4>
            <p className="text-xs sm:text-sm md:text-base text-[#525666] leading-relaxed">
              I don't hand over 60-page PDF audit decks and leave you to figure it out. I design the UX, write the code, configure the Klaviyo flows, build the Make.com scenarios, and verify tracking live in production.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3.5 rounded-xl bg-[#111318] text-white text-xs sm:text-sm font-bold hover:bg-[#232733] transition-all min-h-[44px]"
            >
              Book 30-Min Discovery Call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
