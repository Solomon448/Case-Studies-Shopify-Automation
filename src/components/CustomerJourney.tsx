import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Compass, 
  Layout, 
  Bot, 
  Eye, 
  ShoppingBag, 
  CreditCard, 
  CheckCircle2, 
  RefreshCw, 
  Award,
  Zap,
  Database,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { customerJourneyNodes } from '../data/caseStudyData';
import { JourneyNode } from '../types';

export const CustomerJourney: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ai-assistant');
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeSimulationIndex, setActiveSimulationIndex] = useState<number>(0);

  useEffect(() => {
    let interval: any;
    if (isSimulating) {
      interval = setInterval(() => {
        setActiveSimulationIndex((prev) => {
          const nextIndex = (prev + 1) % customerJourneyNodes.length;
          setSelectedNodeId(customerJourneyNodes[nextIndex].id);
          return nextIndex;
        });
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const selectedNode = customerJourneyNodes.find(n => n.id === selectedNodeId) || customerJourneyNodes[3];

  const getNodeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-4 h-4" />;
      case 'Layout': return <Layout className="w-4 h-4" />;
      case 'Layers': return <Layers className="w-4 h-4" />;
      case 'Bot': return <Bot className="w-4 h-4" />;
      case 'Eye': return <Eye className="w-4 h-4" />;
      case 'ShoppingBag': return <ShoppingBag className="w-4 h-4" />;
      case 'CreditCard': return <CreditCard className="w-4 h-4" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-4 h-4" />;
      case 'RefreshCw': return <RefreshCw className="w-4 h-4" />;
      case 'Award': return <Award className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  const getStageBadgeColor = (stage: string) => {
    switch (stage) {
      case 'Discovery': return 'bg-amber-100/80 text-amber-900 border-amber-200';
      case 'Engagement': return 'bg-sky-100/80 text-sky-900 border-sky-200';
      case 'Conversion': return 'bg-emerald-100/80 text-emerald-900 border-emerald-200';
      case 'Retention': return 'bg-purple-100/80 text-purple-900 border-purple-200';
      default: return 'bg-slate-100 text-slate-900 border-slate-200';
    }
  };

  return (
    <section id="journey" className="py-20 md:py-28 bg-[#f5f4ee] border-b border-[#e2e0d8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#111318]" />
              04 / Architecture Map
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-3 leading-tight">
              The Redesigned Customer Journey
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
              A continuous, frictionless 10-stage pipeline uniting storefront CRO levers with automated event-triggered data pipelines.
            </p>
          </div>

          {/* Interactive Simulation Controls */}
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-[#dedcd4] shadow-xs">
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              id="simulate-journey-btn"
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[44px] ${
                isSimulating
                  ? 'bg-amber-500 text-slate-900 shadow-xs'
                  : 'bg-[#111318] text-white hover:bg-[#232733]'
              }`}
            >
              {isSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isSimulating ? 'Pause Simulation' : 'Simulate Journey'}</span>
            </button>

            <button
              onClick={() => {
                setIsSimulating(false);
                setActiveSimulationIndex(0);
                setSelectedNodeId(customerJourneyNodes[0].id);
              }}
              className="p-2.5 rounded-xl text-[#525666] hover:text-[#111318] hover:bg-[#f0eee8] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              title="Reset to start"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 10-Step Interactive Pipeline Strip */}
        <div className="bg-white rounded-2xl border border-[#dedcd4] p-4 sm:p-6 mb-8 shadow-xs overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Top Stage Headers */}
            <div className="grid grid-cols-4 gap-2 mb-4 pb-2 border-b border-[#eeece6] text-xs sm:text-sm font-mono font-bold text-center">
              <div className="py-1.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200">1. Discovery Stage</div>
              <div className="py-1.5 rounded-lg bg-sky-50 text-sky-900 border border-sky-200">2. Engagement Stage</div>
              <div className="py-1.5 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200">3. Conversion Stage</div>
              <div className="py-1.5 rounded-lg bg-purple-50 text-purple-900 border border-purple-200">4. Retention Stage</div>
            </div>

            {/* Pipeline Step Sequence */}
            <div className="grid grid-cols-10 gap-2 relative items-center">
              {/* Subtle connecting track */}
              <div className="absolute top-1/2 left-4 right-4 h-[2px] bg-[#e8e6de] -translate-y-1/2 z-0" />

              {customerJourneyNodes.map((node, index) => {
                const isSelected = node.id === selectedNodeId;
                const isCurrentSimStep = isSimulating && activeSimulationIndex === index;

                return (
                  <button
                    key={node.id}
                    onClick={() => {
                      setIsSimulating(false);
                      setSelectedNodeId(node.id);
                    }}
                    className={`relative z-10 flex flex-col items-center text-center p-2 sm:p-2.5 rounded-xl transition-all min-h-[96px] justify-between ${
                      isSelected || isCurrentSimStep
                        ? 'bg-[#111318] text-white shadow-md scale-105 ring-2 ring-[#111318]'
                        : 'bg-[#faf9f6] text-[#2c303b] hover:bg-[#edebe4] border border-[#e4e2da]'
                    }`}
                  >
                    {/* Step Number Badge */}
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 transition-colors ${
                      isSelected || isCurrentSimStep
                        ? 'bg-amber-400 text-slate-950 font-mono'
                        : 'bg-[#eeece6] text-[#555967]'
                    }`}>
                      {node.stepNumber}
                    </div>

                    <span className="text-[11px] sm:text-xs font-bold tracking-tight leading-tight line-clamp-2 min-h-[30px] flex items-center justify-center">
                      {node.label}
                    </span>

                    <span className={`text-[9px] sm:text-[10px] font-mono mt-1 px-1.5 py-0.5 rounded-md font-semibold ${
                      isSelected || isCurrentSimStep ? 'bg-white/20 text-slate-200' : 'bg-[#eeece6] text-[#6e7382]'
                    }`}>
                      {node.stage}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Stage Deep-Dive Card */}
        <div className="bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-7 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#e5e3dc] mb-6">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#111318] text-white flex items-center justify-center font-mono font-bold text-lg shrink-0">
                {getNodeIcon(selectedNode.icon)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] sm:text-xs font-mono uppercase font-bold px-2.5 py-0.5 rounded-full border ${getStageBadgeColor(selectedNode.stage)}`}>
                    Stage: {selectedNode.stage}
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-[#737887] font-semibold">
                    Step {selectedNode.stepNumber} of 10
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold text-[#111318] tracking-tight mt-0.5">
                  {selectedNode.label}
                </h3>
              </div>
            </div>

            <div className="text-xs sm:text-sm text-[#525666] max-w-sm text-right hidden md:block leading-relaxed">
              {selectedNode.description}
            </div>
          </div>

          {/* 3-Pillar Deep-Dive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {/* Column 1: Storefront UX Conversion Lever */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#faf9f6] border border-[#e5e3dc] space-y-2.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase font-bold text-indigo-900">
                <Layout className="w-4 h-4 text-indigo-700 shrink-0" />
                <span>Storefront UX Lever</span>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-[#2d313e] leading-relaxed">
                {selectedNode.uxLever}
              </p>
            </div>

            {/* Column 2: Event-Driven Automation Trigger */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#faf9f6] border border-[#e5e3dc] space-y-2.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase font-bold text-amber-900">
                <Zap className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Automation Trigger</span>
              </div>
              <p className="text-xs sm:text-sm md:text-base text-[#2d313e] leading-relaxed">
                {selectedNode.automationTrigger}
              </p>
            </div>

            {/* Column 3: Data Attributes Captured */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#faf9f6] border border-[#e5e3dc] space-y-2.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase font-bold text-emerald-900">
                <Database className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Data Captured</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.dataCaptured.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-lg bg-white text-[#2c303d] text-xs sm:text-sm font-mono border border-[#dedcd4] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Root Friction Fixed Callout */}
          <div className="mt-6 pt-4 border-t border-[#e8e6de] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-[#464a57]">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span><strong>Friction Eliminated:</strong> {selectedNode.frictionFix}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const currentIndex = customerJourneyNodes.findIndex(n => n.id === selectedNodeId);
                  const prevIndex = (currentIndex - 1 + customerJourneyNodes.length) % customerJourneyNodes.length;
                  setSelectedNodeId(customerJourneyNodes[prevIndex].id);
                }}
                className="px-3 py-1.5 rounded-lg border border-[#dedcd4] bg-white text-[#2c303d] font-bold hover:bg-[#eeece6] transition-colors"
              >
                ← Prev Stage
              </button>
              <button
                onClick={() => {
                  const currentIndex = customerJourneyNodes.findIndex(n => n.id === selectedNodeId);
                  const nextIndex = (currentIndex + 1) % customerJourneyNodes.length;
                  setSelectedNodeId(customerJourneyNodes[nextIndex].id);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#111318] text-white font-bold hover:bg-[#232733] transition-colors flex items-center gap-1"
              >
                <span>Next Stage</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
