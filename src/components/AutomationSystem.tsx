import React, { useState } from 'react';
import { 
  Cpu, 
  Database, 
  Bot, 
  Mail, 
  MessageSquare, 
  BarChart3, 
  Play, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  ShieldAlert, 
  Layers, 
  Zap,
  Terminal,
  Activity
} from 'lucide-react';
import { automationWorkflows } from '../data/caseStudyData';
import { AutomationWorkflow } from '../types';

export const AutomationSystem: React.FC = () => {
  const [activeWorkflowId, setActiveWorkflowId] = useState<string>('wf-support');
  const [simulatingWorkflow, setSimulatingWorkflow] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);

  const activeWorkflow = automationWorkflows.find(w => w.id === activeWorkflowId) || automationWorkflows[0];

  const handleRunSimulation = (workflow: AutomationWorkflow) => {
    setSimulatingWorkflow(true);
    setActiveStepIndex(0);
    setSimulationLogs([`[00:00.00] ⚡ Event Ingested: ${workflow.trigger}`]);

    workflow.steps.forEach((step, idx) => {
      setTimeout(() => {
        setActiveStepIndex(idx);
        setSimulationLogs(prev => [
          ...prev,
          `[00:0${idx + 1}.20] ✓ Step ${step.order}: ${step.title} executed via [${step.tool}]`,
        ]);

        if (idx === workflow.steps.length - 1) {
          setTimeout(() => {
            setSimulationLogs(prev => [
              ...prev,
              `[00:0${idx + 2}.00] 🎯 Workflow Finished. State stored in analytics pipeline.`,
            ]);
            setSimulatingWorkflow(false);
          }, 800);
        }
      }, (idx + 1) * 900);
    });
  };

  return (
    <section id="automations" className="py-20 md:py-28 bg-[#12141a] text-slate-100 relative overflow-hidden">
      {/* Background Tech Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(#2b3245_1px,transparent_1px)] [background-size:28px_28px] opacity-30 pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/10 blur-3xl pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-amber-400 uppercase tracking-wider mb-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            06 / Core Engineering & Workflows
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight mb-4 leading-tight">
            The Automation System
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed">
            The foundational engine that powers 24/7 revenue recovery, intent-driven customer service, and progressive lifecycle nurture without requiring manual daily oversight.
          </p>
        </div>

        {/* Global Architectural Pipeline Diagram */}
        <div className="mb-12 sm:mb-16 p-5 sm:p-7 md:p-8 rounded-2xl bg-[#1a1e28] border border-[#2d3446] shadow-xl">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#2d3446] mb-6">
            <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-amber-300 font-bold uppercase tracking-wider">
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Full-Stack Automation Topology</span>
            </div>
            <span className="text-xs font-mono text-slate-400 hidden sm:inline">
              Shopify Webhooks → Make.com Engine → Multi-Channel Dispatch
            </span>
          </div>

          {/* 6-Tier Pipeline Flow */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative items-center">
            {/* Stage 1 */}
            <div className="p-3.5 rounded-xl bg-[#232938] border border-[#374158] text-center space-y-1">
              <div className="w-8 h-8 mx-auto rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs sm:text-sm">
                01
              </div>
              <div className="font-bold text-xs sm:text-sm text-white">SHOPIFY</div>
              <div className="text-[10px] sm:text-xs text-slate-400 font-mono">Storefront & APIs</div>
            </div>

            {/* Stage 2 */}
            <div className="p-3.5 rounded-xl bg-[#232938] border border-[#374158] text-center space-y-1">
              <div className="w-8 h-8 mx-auto rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs sm:text-sm">
                02
              </div>
              <div className="font-bold text-xs sm:text-sm text-white">CUSTOMER DATA</div>
              <div className="text-[10px] sm:text-xs text-slate-400 font-mono">Events & Webhooks</div>
            </div>

            {/* Stage 3 */}
            <div className="p-3.5 rounded-xl bg-[#232938] border border-[#374158] text-center space-y-1">
              <div className="w-8 h-8 mx-auto rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs sm:text-sm">
                03
              </div>
              <div className="font-bold text-xs sm:text-sm text-white">AUTOMATION ENGINE</div>
              <div className="text-[10px] sm:text-xs text-slate-400 font-mono">Make.com / Logic</div>
            </div>

            {/* Stage 4 */}
            <div className="p-3.5 rounded-xl bg-[#232938] border border-[#374158] text-center space-y-1">
              <div className="w-8 h-8 mx-auto rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs sm:text-sm">
                04
              </div>
              <div className="font-bold text-xs sm:text-sm text-white">AI / DECISION</div>
              <div className="text-[10px] sm:text-xs text-slate-400 font-mono">NLP & Sizing Rules</div>
            </div>

            {/* Stage 5 */}
            <div className="p-3.5 rounded-xl bg-[#232938] border border-[#374158] text-center space-y-1">
              <div className="w-8 h-8 mx-auto rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-xs sm:text-sm">
                05
              </div>
              <div className="font-bold text-xs sm:text-sm text-white">CHANNELS & CRM</div>
              <div className="text-[10px] sm:text-xs text-slate-400 font-mono">Email, SMS, WhatsApp</div>
            </div>

            {/* Stage 6 */}
            <div className="p-3.5 rounded-xl bg-[#232938] border border-[#374158] text-center space-y-1">
              <div className="w-8 h-8 mx-auto rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs sm:text-sm">
                06
              </div>
              <div className="font-bold text-xs sm:text-sm text-white">ANALYTICS</div>
              <div className="text-[10px] sm:text-xs text-slate-400 font-mono">Attribution & Loop</div>
            </div>
          </div>
        </div>

        {/* 4 Workflows Tab Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {automationWorkflows.map((wf) => {
            const isSelected = wf.id === activeWorkflowId;
            return (
              <button
                key={wf.id}
                onClick={() => {
                  setActiveWorkflowId(wf.id);
                  setActiveStepIndex(-1);
                  setSimulationLogs([]);
                }}
                className={`p-4 rounded-xl text-left transition-all border min-h-[50px] ${
                  isSelected
                    ? 'bg-[#232a39] border-amber-400 shadow-lg text-white'
                    : 'bg-[#181d27] border-[#293040] text-slate-400 hover:text-slate-200 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <span className={isSelected ? 'text-amber-400 font-bold' : 'text-slate-500'}>{wf.number}</span>
                  <span className="text-[10px] sm:text-xs text-slate-400 font-medium">{wf.steps.length} Steps</span>
                </div>
                <h3 className="font-bold text-sm sm:text-base text-white tracking-tight mb-1">
                  {wf.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 line-clamp-2">
                  {wf.category}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Workflow Detailed Visual Node Graph & Live Simulator */}
        <div className="bg-[#181d27] rounded-2xl border border-[#2b3345] p-5 sm:p-7 md:p-8 shadow-2xl">
          {/* Header with Run Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#2b3345] mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded bg-amber-400/20 text-amber-300 font-mono text-xs sm:text-sm font-bold">
                  {activeWorkflow.number}
                </span>
                <span className="text-xs sm:text-sm text-slate-400 font-mono">
                  Trigger: <strong className="text-slate-200">{activeWorkflow.trigger}</strong>
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold text-white tracking-tight">
                {activeWorkflow.title}
              </h3>
            </div>

            {/* Run Simulation Button */}
            <button
              onClick={() => handleRunSimulation(activeWorkflow)}
              disabled={simulatingWorkflow}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md min-h-[44px] ${
                simulatingWorkflow
                  ? 'bg-amber-500 text-slate-950 cursor-wait'
                  : 'bg-white text-[#111318] hover:bg-amber-300'
              }`}
            >
              {simulatingWorkflow ? (
                <>
                  <Activity className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Simulating Webhook Event...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Test Workflow Simulation</span>
                </>
              )}
            </button>
          </div>

          {/* Sequential Step Nodes Grid */}
          <div className="space-y-3 mb-8">
            <div className="text-xs sm:text-sm font-mono uppercase tracking-wider text-slate-400 px-1 font-bold">
              Workflow Sequence & Routing Nodes
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {activeWorkflow.steps.map((step, idx) => {
                const isActive = activeStepIndex === idx;
                const isCompleted = activeStepIndex > idx;

                return (
                  <div
                    key={idx}
                    className={`p-4 sm:p-5 rounded-xl border transition-all ${
                      isActive
                        ? 'bg-amber-400/15 border-amber-400 shadow-md ring-1 ring-amber-400'
                        : isCompleted
                        ? 'bg-[#222938] border-emerald-500/50'
                        : 'bg-[#1f2533] border-[#2e374b]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-mono font-bold ${
                          isActive
                            ? 'bg-amber-400 text-slate-950'
                            : isCompleted
                            ? 'bg-emerald-500 text-white'
                            : 'bg-[#2d364a] text-slate-300'
                        }`}>
                          {isCompleted ? '✓' : step.order}
                        </span>
                        <span className="text-xs font-mono text-slate-400">Step 0{step.order}</span>
                      </div>

                      <span className="px-2.5 py-0.5 rounded bg-[#2c3549] text-slate-300 text-xs font-mono">
                        {step.tool}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm sm:text-base text-white mb-1">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {step.detail}
                    </p>

                    {step.channel && (
                      <div className="mt-3 pt-2 border-t border-[#2e374b] text-xs font-mono text-amber-300 flex items-center gap-1.5 font-semibold">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Channel Output: {step.channel}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Logic Rules & Live Terminal Logs Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
            {/* Logic Branching Rules */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#1f2533] border border-[#2e374b] space-y-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono uppercase font-bold text-amber-300">
                <Cpu className="w-4 h-4 text-amber-400" />
                <span>Deterministic Business Logic & Failsafes</span>
              </div>
              <div className="space-y-2">
                {activeWorkflow.logicRules.map((rule, rIdx) => (
                  <div key={rIdx} className="p-2.5 sm:p-3 rounded-lg bg-[#181d27] border border-[#2c3548] text-xs sm:text-sm text-slate-300 font-mono flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">IF</span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-Time Simulated Webhook Log Stream */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#0f1219] border border-[#252c3c] font-mono text-xs sm:text-sm space-y-2">
              <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-[#252c3c]">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span>WEBHOOK EXECUTION STREAM</span>
                </div>
                <span className="text-xs text-emerald-400 font-bold">STATUS: READY</span>
              </div>

              <div className="min-h-[120px] max-h-[150px] overflow-y-auto space-y-1 text-slate-300 text-xs sm:text-sm py-1">
                {simulationLogs.length === 0 ? (
                  <div className="text-slate-500 italic">
                    Click "Test Workflow Simulation" to dispatch live event payload through the node sequence...
                  </div>
                ) : (
                  simulationLogs.map((log, lIdx) => (
                    <div key={lIdx} className="text-emerald-400 animate-in fade-in">
                      {log}
                    </div>
                  ))
                )}
              </div>

              <div className="pt-2 border-t border-[#252c3c] text-xs sm:text-sm text-slate-400">
                Projected Impact: <strong className="text-white">{activeWorkflow.projectedBenefit}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
