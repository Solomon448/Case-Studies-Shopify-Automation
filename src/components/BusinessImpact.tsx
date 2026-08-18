import React from 'react';
import { 
  BarChart, 
  TrendingUp, 
  ShoppingCart, 
  Clock, 
  CheckCircle, 
  Users, 
  DollarSign, 
  ShieldCheck,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { kpiMetrics } from '../data/caseStudyData';

export const BusinessImpact: React.FC = () => {
  const getMetricIcon = (cat: string) => {
    switch (cat) {
      case 'Conversion': return <TrendingUp className="w-5 h-5" />;
      case 'Efficiency': return <Clock className="w-5 h-5" />;
      case 'Value': return <DollarSign className="w-5 h-5" />;
      case 'Retention': return <Users className="w-5 h-5" />;
      default: return <BarChart className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Conversion': return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Efficiency': return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Value': return 'bg-indigo-50 text-indigo-800 border-indigo-200';
      case 'Retention': return 'bg-purple-50 text-purple-800 border-purple-200';
      default: return 'bg-slate-50 text-slate-800 border-slate-200';
    }
  };

  return (
    <section id="impact" className="py-20 md:py-28 bg-[#f5f4ee] border-b border-[#e2e0d8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#111318]" />
            10 / Measurement & Accountability
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-4 leading-tight">
            Designed for Measurable Impact
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
            As an e-commerce automation consultant, I do not promise vanity numbers or fictional client case statistics. Instead, I establish rigorous, transparent KPI tracking protocols across seven core levers to measure real progress post-launch.
          </p>
        </div>

        {/* 7 KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-12">
          {kpiMetrics.map((kpi, idx) => (
            <div
              key={kpi.id}
              className="bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-6 shadow-xs flex flex-col justify-between hover:border-[#111318] hover:shadow-md transition-all group min-h-[220px]"
            >
              <div className="space-y-4">
                {/* Header with Category Badge */}
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${getCategoryColor(kpi.category)}`}>
                    {kpi.category} Focus
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#f0eee8] text-[#111318] flex items-center justify-center group-hover:bg-[#111318] group-hover:text-white transition-all">
                    {getMetricIcon(kpi.category)}
                  </div>
                </div>

                {/* Metric Name */}
                <div>
                  <h3 className="text-lg sm:text-xl font-display font-extrabold text-[#111318] tracking-tight mb-1.5">
                    {kpi.metric}
                  </h3>
                  <div className="text-xs sm:text-sm font-mono font-bold text-emerald-700 bg-emerald-50/80 p-2.5 rounded-lg border border-emerald-200">
                    Projected Target: {kpi.targetBenchmark}
                  </div>
                </div>

                {/* Why it Matters & Measurement */}
                <div className="space-y-2 text-xs sm:text-sm">
                  <div>
                    <span className="font-semibold text-[#111318]">Strategic Impact: </span>
                    <span className="text-[#525666] leading-relaxed">{kpi.whyItMatters}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#111318]">Measurement Source: </span>
                    <span className="text-[#525666] font-mono text-xs">{kpi.measurementMethod}</span>
                  </div>
                </div>
              </div>

              {/* Monitoring Cadence Tag */}
              <div className="mt-6 pt-4 border-t border-[#f0eee8] flex items-center justify-between text-xs sm:text-sm text-[#6d7281] font-mono">
                <div className="flex items-center gap-1.5 font-medium">
                  <Calendar className="w-4 h-4 text-[#111318]" />
                  <span>Cadence:</span>
                </div>
                <span className="font-bold text-[#111318]">{kpi.monitoringCadence}</span>
              </div>
            </div>
          ))}

          {/* 8th Summary Card / Measurement Commitment */}
          <div className="bg-[#181d27] text-white rounded-2xl border border-[#2b3345] p-5 sm:p-6 shadow-md flex flex-col justify-between min-h-[220px]">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-amber-400 font-bold uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>Post-Launch Governance</span>
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-display font-extrabold text-white tracking-tight leading-snug">
                Continuous A/B Iteration & Governance
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Automations are not "set and forget." Every client engagement includes monthly health checks, workflow deliverability audits, and iterative conversion rate optimization experiments.
              </p>
            </div>

            <div className="pt-4 border-t border-[#2b3345] text-xs sm:text-sm font-mono text-slate-400 flex items-center justify-between">
              <span>Weekly Reporting Dashboard</span>
              <span className="text-emerald-400 font-bold">100% Transparent</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
