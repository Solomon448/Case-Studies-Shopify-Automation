import React from 'react';
import { 
  Layers, 
  Cpu, 
  Mail, 
  MessageSquare, 
  BarChart3, 
  Sparkles, 
  Zap, 
  Database,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { techStack } from '../data/caseStudyData';

export const ToolsTechnology: React.FC = () => {
  const categories = [
    { title: 'Storefront & Platform', filter: 'Platform' },
    { title: 'Orchestration & Logic', filter: 'Automation' },
    { title: 'Lifecycle & Messaging', filter: 'Messaging & CRM' },
    { title: 'Intelligence & NLP', filter: 'AI & Intelligence' },
    { title: 'Telemetry & Analytics', filter: 'Analytics' },
  ];

  return (
    <section id="tech-stack" className="py-20 md:py-28 bg-[#faf9f6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#111318]" />
            11 / Technical Stack & Integrations
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-4 leading-tight">
            Proposed Modern E-Commerce Stack
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
            A battle-tested architecture connecting best-in-class e-commerce tools through clean webhooks, API pipelines, and deterministic automation logic.
          </p>
        </div>

        {/* Tech Stack Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-8 sm:mb-10">
          {techStack.map((tool, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-[#111318] hover:shadow-md transition-all group min-h-[220px]"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] sm:text-xs font-mono uppercase font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
                    {tool.badge}
                  </span>
                  <span className="text-[10px] sm:text-xs font-mono text-[#737887]">
                    Layer 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-display font-extrabold text-[#111318] tracking-tight mb-1">
                  {tool.name}
                </h3>
                <div className="text-xs sm:text-sm font-mono text-[#5f6474] font-semibold mb-3">
                  {tool.role}
                </div>

                <p className="text-xs sm:text-sm text-[#525666] leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#f0eee8] flex items-center justify-between text-xs sm:text-sm text-[#6d7281] font-mono">
                <span className="text-emerald-700 font-bold">● Proposed Integration</span>
                <span className="text-[#111318] font-bold">API / Webhook</span>
              </div>
            </div>
          ))}
        </div>

        {/* Integration Architecture Disclaimer Note */}
        <div className="p-4 sm:p-5 rounded-xl bg-[#eeece6] border border-[#dcdad0] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#525666]">
          <div className="flex items-center gap-2 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
            <span><strong>Architectural Note:</strong> These technologies represent the proposed target production stack for client deployments.</span>
          </div>
          <span className="font-mono text-[#737887] font-semibold">Zero Bloat • Headless & Liquid Compatible</span>
        </div>
      </div>
    </section>
  );
};
