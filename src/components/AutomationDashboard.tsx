import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  ShoppingCart, 
  MessageSquare, 
  Mail, 
  Users, 
  Layers, 
  Calendar, 
  Sparkles, 
  CheckCircle, 
  Zap, 
  ArrowUpRight, 
  Clock,
  Filter
} from 'lucide-react';

export const AutomationDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | 'q3' | 'ytd'>('30d');

  const getMetricMultiplier = () => {
    switch (timeRange) {
      case '7d': return 0.25;
      case '30d': return 1.0;
      case 'q3': return 3.1;
      case 'ytd': return 8.4;
      default: return 1.0;
    }
  };

  const mult = getMetricMultiplier();

  const metrics = [
    {
      title: 'Store Conversion Rate',
      value: '3.18%',
      change: '+0.85%',
      isPositive: true,
      subtext: 'vs 2.33% baseline',
      icon: TrendingUp,
      badgeColor: 'text-emerald-700 bg-emerald-50',
    },
    {
      title: 'Cart Abandonment Recovery',
      value: '14.6%',
      change: '+10.4%',
      isPositive: true,
      subtext: `$${Math.round(28450 * mult).toLocaleString()} recovered`,
      icon: ShoppingCart,
      badgeColor: 'text-emerald-700 bg-emerald-50',
    },
    {
      title: 'AI Automated Inquiries',
      value: '72.4%',
      change: '+72.4%',
      isPositive: true,
      subtext: `${Math.round(1480 * mult).toLocaleString()} resolved tickets`,
      icon: MessageSquare,
      badgeColor: 'text-indigo-700 bg-indigo-50',
    },
    {
      title: 'Email & SMS Attributed Rev',
      value: '34.2%',
      change: '+14.8%',
      isPositive: true,
      subtext: `$${Math.round(48200 * mult).toLocaleString()} total attribution`,
      icon: Mail,
      badgeColor: 'text-purple-700 bg-purple-50',
    },
    {
      title: '60-Day Repeat Customer Rate',
      value: '22.8%',
      change: '+15.0%',
      isPositive: true,
      subtext: 'vs 7.8% prior baseline',
      icon: Users,
      badgeColor: 'text-emerald-700 bg-emerald-50',
    },
    {
      title: 'Average Support Response Time',
      value: '< 12s',
      change: '-4h 18m',
      isPositive: true,
      subtext: 'Sub-5-second AI first triage',
      icon: Clock,
      badgeColor: 'text-amber-700 bg-amber-50',
    },
  ];

  const topWorkflows = [
    {
      name: 'Workflow 02: 3-Tier Abandoned Cart Recovery',
      channel: 'Email + SMS',
      sent: Math.round(1840 * mult),
      converted: Math.round(268 * mult),
      convRate: '14.6%',
      rev: `$${Math.round(28450 * mult).toLocaleString()}`,
      status: 'Active (Optimized)',
    },
    {
      name: 'Workflow 01: AI Support & Intent Routing',
      channel: 'Chat / WhatsApp',
      sent: Math.round(2140 * mult),
      converted: Math.round(412 * mult),
      convRate: '19.2%',
      rev: `$${Math.round(18200 * mult).toLocaleString()}`,
      status: 'Active (Optimized)',
    },
    {
      name: 'Workflow 03: Post-Purchase Nurture & Cross-Sell',
      channel: 'Email / Klaviyo',
      sent: Math.round(1220 * mult),
      converted: Math.round(278 * mult),
      convRate: '22.8%',
      rev: `$${Math.round(22940 * mult).toLocaleString()}`,
      status: 'Active (Optimized)',
    },
    {
      name: 'Workflow 04: Style Finder Quiz Welcome Series',
      channel: 'Email / Zero-Party',
      sent: Math.round(3420 * mult),
      converted: Math.round(445 * mult),
      convRate: '13.0%',
      rev: `$${Math.round(31150 * mult).toLocaleString()}`,
      status: 'Active (Optimized)',
    },
  ];

  const topProducts = [
    { name: 'Merino Minimalist Overshirt', price: '$185', conversion: '4.8%', units: Math.round(342 * mult) },
    { name: 'Structured Twill Bomber', price: '$240', conversion: '3.9%', units: Math.round(215 * mult) },
    { name: 'Pleated Relaxed Trouser', price: '$145', conversion: '4.2%', units: Math.round(284 * mult) },
    { name: 'Raw Edge Tonal Tee (3-Pack)', price: '$110', conversion: '5.6%', units: Math.round(490 * mult) },
  ];

  return (
    <section id="dashboard" className="py-20 md:py-28 bg-[#faf9f6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#111318]" />
              09 / Telemetry & Attribution
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-4 leading-tight">
              Automation & Conversion Dashboard
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
              Unified analytics architecture integrating Shopify order webhooks, Klaviyo event attribution, and AI response telemetry into a single real-time executive dashboard.
            </p>
          </div>

          {/* Time Filter Controls */}
          <div className="flex items-center bg-[#eeece6] p-1.5 rounded-2xl border border-[#dedcd4]">
            <button
              onClick={() => setTimeRange('7d')}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all min-h-[38px] ${
                timeRange === '7d' ? 'bg-[#111318] text-white shadow-xs' : 'text-[#505463] hover:text-[#111318]'
              }`}
            >
              7D
            </button>
            <button
              onClick={() => setTimeRange('30d')}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all min-h-[38px] ${
                timeRange === '30d' ? 'bg-[#111318] text-white shadow-xs' : 'text-[#505463] hover:text-[#111318]'
              }`}
            >
              30D
            </button>
            <button
              onClick={() => setTimeRange('q3')}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all min-h-[38px] ${
                timeRange === 'q3' ? 'bg-[#111318] text-white shadow-xs' : 'text-[#505463] hover:text-[#111318]'
              }`}
            >
              Q3 Projected
            </button>
            <button
              onClick={() => setTimeRange('ytd')}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all min-h-[38px] ${
                timeRange === 'ytd' ? 'bg-[#111318] text-white shadow-xs' : 'text-[#505463] hover:text-[#111318]'
              }`}
            >
              YTD
            </button>
          </div>
        </div>

        {/* Prominent Demo Project Disclaimer Badge */}
        <div className="mb-8 p-4 rounded-xl bg-amber-50/80 border border-amber-200/90 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-amber-900 font-mono">
          <div className="flex items-center gap-2 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
            <span className="font-bold">Illustrative dashboard — Demo project</span>
            <span className="text-amber-800 hidden md:inline">• Illustrating the measurement framework and telemetry points configured for clients.</span>
          </div>
          <span className="font-semibold">Shopify + GA4 + Klaviyo API Data Bridge</span>
        </div>

        {/* Top 6 KPI Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-[#dedcd4] p-4 sm:p-5 shadow-2xs space-y-1.5 hover:border-[#111318] transition-colors"
              >
                <div className="flex items-center justify-between text-[#737887]">
                  <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider truncate font-semibold">{m.title}</span>
                  <Icon className="w-4 h-4 text-[#111318] shrink-0" />
                </div>

                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#111318] tracking-tight">
                  {m.value}
                </div>

                <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono">
                  <span className={`px-1.5 py-0.5 rounded font-bold ${m.badgeColor}`}>
                    {m.change}
                  </span>
                  <span className="text-[#737887] truncate">{m.subtext}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Middle Section: Funnel Health Visualizer + Top Automated Flows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-8 sm:mb-10">
          {/* Funnel Health & Cart Recovery Chart */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-7 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#eeece6]">
              <div>
                <h3 className="font-display font-extrabold text-base sm:text-lg text-[#111318]">
                  Conversion Funnel Telemetry
                </h3>
                <span className="text-xs sm:text-sm text-[#737887] font-mono">Session-to-Purchase Stages</span>
              </div>
              <span className="text-xs font-mono text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-md">
                ● Live Event Feed
              </span>
            </div>

            {/* Visual Funnel Bars */}
            <div className="space-y-4 text-xs sm:text-sm">
              <div>
                <div className="flex justify-between font-semibold text-[#111318] mb-1">
                  <span>1. Storefront Visitors</span>
                  <span className="font-mono">{Math.round(48200 * mult).toLocaleString()} (100%)</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#f0eee8] overflow-hidden">
                  <div className="h-full bg-slate-900 rounded-full w-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-[#111318] mb-1">
                  <span>2. Product Discovery & PDP Views</span>
                  <span className="font-mono">{Math.round(28400 * mult).toLocaleString()} (58.9%)</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#f0eee8] overflow-hidden">
                  <div className="h-full bg-indigo-700 rounded-full w-[58.9%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-[#111318] mb-1">
                  <span>3. Added to Smart Cart Drawer</span>
                  <span className="font-mono">{Math.round(5980 * mult).toLocaleString()} (12.4%)</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#f0eee8] overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full w-[24%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-[#111318] mb-1">
                  <span>4. Initiated Checkout (ShopPay / 1-Tap)</span>
                  <span className="font-mono">{Math.round(2840 * mult).toLocaleString()} (5.8%)</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#f0eee8] overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full w-[16%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-[#111318] mb-1">
                  <span>5. Completed Orders (Direct + Recovered)</span>
                  <span className="font-mono text-emerald-700 font-bold">{Math.round(1532 * mult).toLocaleString()} (3.18%)</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#f0eee8] overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full w-[9.5%]" />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#eeece6] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#616675]">
              <span>Checkout Velocity: 1-Tap ShopPay cut abandonment by 34%</span>
              <span className="font-bold font-mono text-[#111318]">AOV: $178.40</span>
            </div>
          </div>

          {/* Top Automated Workflows Performance Table */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-7 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#eeece6]">
              <div>
                <h3 className="font-display font-extrabold text-base sm:text-lg text-[#111318]">
                  Automated Workflow Attribution
                </h3>
                <span className="text-xs sm:text-sm text-[#737887] font-mono">Revenue & Conversion by Event Loop</span>
              </div>
              <span className="text-xs sm:text-sm font-mono font-bold text-[#111318]">
                Total Flow Rev: ${Math.round(100740 * mult).toLocaleString()}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#eeece6] text-[#737887] font-mono text-xs uppercase font-bold">
                    <th className="pb-2.5">Workflow</th>
                    <th className="pb-2.5">Channel</th>
                    <th className="pb-2.5 text-right">Delivered</th>
                    <th className="pb-2.5 text-right">Conv %</th>
                    <th className="pb-2.5 text-right">Attributed Rev</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0eee8]">
                  {topWorkflows.map((wf, wIdx) => (
                    <tr key={wIdx} className="hover:bg-[#faf9f6] transition-colors">
                      <td className="py-3 font-semibold text-[#111318] pr-2">
                        {wf.name}
                      </td>
                      <td className="py-3 text-[#5e6373] font-mono text-xs">
                        {wf.channel}
                      </td>
                      <td className="py-3 text-right font-mono text-[#111318]">
                        {wf.sent.toLocaleString()}
                      </td>
                      <td className="py-3 text-right font-mono font-bold text-emerald-700">
                        {wf.convRate}
                      </td>
                      <td className="py-3 text-right font-mono font-bold text-[#111318]">
                        {wf.rev}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-2 text-xs sm:text-sm text-[#737887] flex flex-wrap items-center justify-between gap-2">
              <span>Attribution Window: 5-day post-click / 24-hr post-open</span>
              <span className="font-mono text-indigo-700 font-bold">Klaviyo + Make Webhooks</span>
            </div>
          </div>
        </div>

        {/* Bottom Top Products Bar */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#eeece6] border border-[#dedcd4] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topProducts.map((p, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white border border-[#dedcd4] text-xs sm:text-sm space-y-1.5">
              <div className="text-[10px] sm:text-xs font-mono text-[#737887] font-semibold">Top Performing SKU 0{idx + 1}</div>
              <div className="font-bold text-sm sm:text-base text-[#111318] truncate">{p.name}</div>
              <div className="flex items-center justify-between text-xs sm:text-sm pt-1 font-mono">
                <span className="font-bold text-[#111318]">{p.price}</span>
                <span className="text-emerald-700 font-bold">CR: {p.conversion}</span>
                <span className="text-[#737887]">{p.units} sold</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
