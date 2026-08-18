import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  MessageSquare, 
  Compass, 
  TrendingUp, 
  ShieldAlert, 
  FileText, 
  CheckCircle, 
  UserCheck, 
  Send, 
  ArrowRight,
  HelpCircle,
  Zap,
  CornerDownRight
} from 'lucide-react';
import { aiCapabilities } from '../data/caseStudyData';

export const AIIntegration: React.FC = () => {
  const [selectedCapId, setSelectedCapId] = useState<string>('ai-faq');
  const [testQuery, setTestQuery] = useState<string>('I am 6\'1, 185 lbs. Do your heavy fleece hoodies run oversized or slim?');
  const [analyzing, setAnalyzing] = useState(false);
  const [simulatedAnalysis, setSimulatedAnalysis] = useState<{
    intent: string;
    sentiment: string;
    confidence: string;
    suggestedAction: string;
    aiResponse: string;
    humanEscalationRequired: boolean;
  } | null>({
    intent: 'Sizing_Garment_Fit_Query',
    sentiment: 'Neutral / High Intent',
    confidence: '99.4%',
    suggestedAction: 'Query Garment Measurement Table → Recommend Size L → Inject 1-Click Buy Link',
    aiResponse: 'Our Heavy Fleece Hoodie is engineered with an intentional drop-shoulder, relaxed drape. Based on your build (6\'1", 185 lbs), Size L will give you the intended relaxed silhouette. If you prefer a tailored fit, Size M is recommended.',
    humanEscalationRequired: false,
  });

  const getCapIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5" />;
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5" />;
      case 'FileText': return <FileText className="w-5 h-5" />;
      default: return <Bot className="w-5 h-5" />;
    }
  };

  const sampleQueries = [
    {
      label: 'Sizing Query',
      query: 'I am 6\'1, 185 lbs. Do your heavy fleece hoodies run oversized or slim?',
      intent: 'Sizing_Garment_Fit_Query',
      sentiment: 'Neutral / High Purchase Intent',
      confidence: '99.4%',
      suggestedAction: 'Query Garment Measurement Table → Recommend Size L → Inject 1-Click Buy Link',
      aiResponse: 'Our Heavy Fleece Hoodie is engineered with an intentional drop-shoulder, relaxed drape. Based on your build (6\'1", 185 lbs), Size L will give you the intended relaxed silhouette. If you prefer a tailored fit, Size M is recommended.',
      escalation: false,
    },
    {
      label: 'Order Tracking & Delay',
      query: 'Where is my order #NV-8921? The tracking hasn\'t updated in 48 hours.',
      intent: 'Order_Status_Carrier_Delay',
      sentiment: 'Anxious / Urgent',
      confidence: '98.8%',
      suggestedAction: 'Fetch Live FedEx Webhook → Package in transit (ETA: Tomorrow 3 PM) → Send live tracking map',
      aiResponse: 'I checked Order #NV-8921 with FedEx. Your package is currently at the regional distribution center and scheduled for doorstep delivery tomorrow by 3:00 PM. Here is your direct live GPS tracking link.',
      escalation: false,
    },
    {
      label: 'Damaged Item / Frustration',
      query: 'My merino overshirt arrived with a loose button and I am very disappointed.',
      intent: 'Quality_Defect_Return_Urgent',
      sentiment: 'Frustrated / High Churn Risk',
      confidence: '97.2%',
      suggestedAction: 'Auto-generate prepaid return label + Escalate to Senior Stylist Sarah with 15-min SLA',
      aiResponse: 'We sincerely apologize for this defect. I have already generated a complimentary prepaid exchange label for you (#RT-4921) and flagged our lead care specialist Sarah who will assist you directly.',
      escalation: true,
    },
    {
      label: 'Wholesale B2B Inquiry',
      query: 'We operate a multi-brand boutique in Tokyo and want to order 150 units of your FW26 collection.',
      intent: 'B2B_Wholesale_High_Value_Lead',
      sentiment: 'Commercial / High Value',
      confidence: '99.1%',
      suggestedAction: 'Create Deal in HubSpot ($28,000 projected) → Trigger WhatsApp notification to Head of Wholesale',
      aiResponse: 'Thank you for your interest in stocking NOVA WEAR. I have logged your Tokyo boutique inquiry with our wholesale director Marcus, who will send the FW26 wholesale linesheet and lookbook within 2 hours.',
      escalation: true,
    },
  ];

  const handleTestQuery = (q: typeof sampleQueries[0]) => {
    setTestQuery(q.query);
    setAnalyzing(true);
    setTimeout(() => {
      setSimulatedAnalysis({
        intent: q.intent,
        sentiment: q.sentiment,
        confidence: q.confidence,
        suggestedAction: q.suggestedAction,
        aiResponse: q.aiResponse,
        humanEscalationRequired: q.escalation,
      });
      setAnalyzing(false);
    }, 600);
  };

  const selectedCap = aiCapabilities.find(c => c.id === selectedCapId) || aiCapabilities[1];

  return (
    <section id="ai-system" className="py-20 md:py-28 bg-[#faf9f6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#111318]" />
            07 / Augmented Intelligence
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-4 leading-tight">
            AI Integration: Augmenting, Not Replacing Humans
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
            AI is deployed strategically as an assistive copilot that eliminates repetitive queries, resolves sizing hesitation, and triages support tickets while seamlessly escalating complex moments to human specialists.
          </p>
        </div>

        {/* 6 AI Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-12 sm:mb-16">
          {aiCapabilities.map((cap) => {
            const isSelected = cap.id === selectedCapId;
            return (
              <button
                key={cap.id}
                onClick={() => setSelectedCapId(cap.id)}
                className={`p-5 sm:p-6 rounded-2xl text-left transition-all border flex flex-col justify-between min-h-[160px] ${
                  isSelected
                    ? 'bg-white border-[#111318] shadow-md ring-1 ring-[#111318]'
                    : 'bg-[#eeece6]/60 border-[#dedcd4] hover:bg-white hover:border-[#c9c7be]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-2.5 rounded-xl ${
                      isSelected ? 'bg-[#111318] text-white' : 'bg-[#dedcd4] text-[#3e4250]'
                    }`}>
                      {getCapIcon(cap.icon)}
                    </div>
                    <span className="text-[10px] sm:text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
                      Assistive AI
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#111318] mb-1.5 tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525666] leading-relaxed mb-4">
                    {cap.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#e8e6de] text-xs sm:text-sm text-[#4f5362] flex items-center justify-between">
                  <span className="font-medium">Human-in-the-Loop Safe</span>
                  <span className="text-indigo-700 font-bold font-mono">Inspect →</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Live Intent Classifier & Sandbox */}
        <div className="bg-white rounded-2xl border border-[#dedcd4] p-5 sm:p-7 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#e5e3dc] mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-indigo-700 font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Live Intent Classifier & Guardrail Sandbox</span>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold text-[#111318] tracking-tight">
                Simulate Customer Inquiry Classification
              </h3>
            </div>

            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#525666] font-mono font-semibold">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span>Guardrails: 100% Policy-Safe</span>
            </div>
          </div>

          {/* Quick Query Pickers */}
          <div className="mb-6 space-y-4">
            <div>
              <div className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#737887] mb-2 font-bold">
                Select Sample Customer Inquiry or Type Custom:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {sampleQueries.map((sq, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleTestQuery(sq)}
                    className={`p-3 rounded-xl text-left text-xs sm:text-sm font-medium border transition-all min-h-[60px] ${
                      testQuery === sq.query
                        ? 'bg-[#111318] text-white border-[#111318] shadow-xs'
                        : 'bg-[#faf9f6] text-[#2d313d] border-[#dedcd4] hover:bg-[#edebe4]'
                    }`}
                  >
                    <div className="font-bold text-xs font-mono mb-1 text-amber-500">
                      {sq.label}
                    </div>
                    <div className="truncate text-xs opacity-90">
                      "{sq.query}"
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Input Bar */}
            <div className="flex flex-wrap sm:flex-nowrap gap-2 items-center">
              <input
                type="text"
                value={testQuery}
                onChange={(e) => setTestQuery(e.target.value)}
                placeholder="Type any simulated customer question..."
                className="w-full px-4 py-2.5 rounded-xl border border-[#dedcd4] bg-[#faf9f6] text-xs sm:text-sm text-[#111318] font-mono focus:outline-hidden focus:border-[#111318]"
              />
              <button
                onClick={() => {
                  setAnalyzing(true);
                  setTimeout(() => {
                    const isSizing = testQuery.toLowerCase().includes('size') || testQuery.toLowerCase().includes('fit') || testQuery.toLowerCase().includes('lbs') || testQuery.toLowerCase().includes('height');
                    const isReturn = testQuery.toLowerCase().includes('return') || testQuery.toLowerCase().includes('refund') || testQuery.toLowerCase().includes('damaged');
                    const isTracking = testQuery.toLowerCase().includes('track') || testQuery.toLowerCase().includes('order') || testQuery.toLowerCase().includes('ship');
                    
                    if (isSizing) {
                      setSimulatedAnalysis({
                        intent: 'Sizing_Garment_Fit_Query',
                        sentiment: 'Neutral / High Intent',
                        confidence: '99.2%',
                        suggestedAction: 'Query Garment Sizing Specs → Recommend Size → Attach Visual Fit Guide',
                        aiResponse: 'Based on our garment drape parameters, size M offers a relaxed streetwear silhouette while size S offers a classic tailored fit.',
                        humanEscalationRequired: false,
                      });
                    } else if (isReturn) {
                      setSimulatedAnalysis({
                        intent: 'Return_Exchange_Request',
                        sentiment: 'Caution / Support Priority',
                        confidence: '98.5%',
                        suggestedAction: 'Generate instant prepaid QR return code → Route to VIP stylist team',
                        aiResponse: 'We have initiated your 30-day exchange process. A prepaid return shipping label and QR code has been sent to your email.',
                        humanEscalationRequired: true,
                      });
                    } else if (isTracking) {
                      setSimulatedAnalysis({
                        intent: 'Order_Fulfillment_Status',
                        sentiment: 'Inquiry / Neutral',
                        confidence: '99.0%',
                        suggestedAction: 'Fetch Live Courier Carrier API → Display realtime tracking timeline',
                        aiResponse: 'Your parcel is in transit with FedEx Priority and estimated for doorstep arrival within 48 hours.',
                        humanEscalationRequired: false,
                      });
                    } else {
                      setSimulatedAnalysis({
                        intent: 'General_Product_Assistance',
                        sentiment: 'Exploratory / High Engagement',
                        confidence: '96.8%',
                        suggestedAction: 'Extract context → Generate accurate catalog response with styling suggestions',
                        aiResponse: 'Thank you for your question about NOVA WEAR. All our pieces are crafted from 100% sustainably sourced organic materials.',
                        humanEscalationRequired: false,
                      });
                    }
                    setAnalyzing(false);
                  }, 600);
                }}
                disabled={analyzing}
                className="px-5 py-2.5 rounded-xl bg-[#111318] text-white text-xs sm:text-sm font-bold shrink-0 hover:bg-[#232733] min-h-[42px] flex items-center gap-1.5"
              >
                <Zap className="w-4 h-4 text-amber-400" />
                <span>{analyzing ? 'Analyzing...' : 'Classify Intent'}</span>
              </button>
            </div>
          </div>

          {/* Simulated Classification Output Box */}
          {simulatedAnalysis && (
            <div className="p-4 sm:p-5 rounded-xl bg-[#faf9f6] border border-[#dedcd4] space-y-4">
              {/* Telemetry Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs sm:text-sm font-mono">
                <div className="p-3 rounded-lg bg-white border border-[#dedcd4]">
                  <div className="text-[10px] sm:text-xs text-[#737887] uppercase font-bold">Detected Intent</div>
                  <div className="font-bold text-[#111318] text-xs sm:text-sm truncate mt-0.5">
                    {simulatedAnalysis.intent}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#dedcd4]">
                  <div className="text-[10px] sm:text-xs text-[#737887] uppercase font-bold">Sentiment & Urgency</div>
                  <div className="font-bold text-[#111318] text-xs sm:text-sm truncate mt-0.5">
                    {simulatedAnalysis.sentiment}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#dedcd4]">
                  <div className="text-[10px] sm:text-xs text-[#737887] uppercase font-bold">Confidence Score</div>
                  <div className="font-bold text-emerald-700 text-xs sm:text-sm mt-0.5">
                    {simulatedAnalysis.confidence}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#dedcd4]">
                  <div className="text-[10px] sm:text-xs text-[#737887] uppercase font-bold">Human Handover</div>
                  <div className={`font-bold text-xs sm:text-sm mt-0.5 ${
                    simulatedAnalysis.humanEscalationRequired ? 'text-amber-700' : 'text-emerald-700'
                  }`}>
                    {simulatedAnalysis.humanEscalationRequired ? '⚡ Escalated to Agent' : '✓ Automated Resolution'}
                  </div>
                </div>
              </div>

              {/* Action Plan */}
              <div className="p-3.5 rounded-lg bg-white border border-[#dedcd4] text-xs sm:text-sm">
                <div className="font-mono text-xs uppercase tracking-wider text-[#737887] mb-1 font-bold">
                  Automated Decision Path:
                </div>
                <div className="font-mono text-xs sm:text-sm text-[#20232c] flex items-center gap-1.5 font-medium">
                  <CornerDownRight className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>{simulatedAnalysis.suggestedAction}</span>
                </div>
              </div>

              {/* Generated Response */}
              <div className="p-4 sm:p-5 rounded-lg bg-indigo-50/60 border border-indigo-200/80 text-xs sm:text-sm">
                <div className="flex items-center gap-1.5 font-bold text-indigo-950 mb-1.5">
                  <Bot className="w-4 h-4 text-indigo-700 shrink-0" />
                  <span>Generated Contextual Response (Delivered in &lt; 2.4s):</span>
                </div>
                <p className="text-[#1e222e] leading-relaxed text-xs sm:text-sm md:text-base">
                  "{simulatedAnalysis.aiResponse}"
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
