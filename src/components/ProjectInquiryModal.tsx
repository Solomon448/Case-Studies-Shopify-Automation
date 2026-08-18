import React, { useState } from 'react';
import { 
  X, 
  Check, 
  Send, 
  Calendar, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  MessageSquare
} from 'lucide-react';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectInquiryModal: React.FC<ProjectInquiryModalProps> = ({ isOpen, onClose }) => {
  const [storeUrl, setStoreUrl] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [selectedBottlenecks, setSelectedBottlenecks] = useState<string[]>(['Abandoned Cart Recovery', 'Shopify PDP / CRO Redesign']);
  const [monthlyRevenue, setMonthlyRevenue] = useState('$50k - $150k');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const bottlenecks = [
    'Shopify PDP / CRO Redesign',
    'Abandoned Cart Recovery',
    'AI Customer Support Triage',
    'Post-Purchase Retention Flows',
    'Klaviyo Zero-Party Segmentation',
    'Full Funnel Diagnostic Audit',
  ];

  const toggleBottleneck = (item: string) => {
    if (selectedBottlenecks.includes(item)) {
      setSelectedBottlenecks(selectedBottlenecks.filter(b => b !== item));
    } else {
      setSelectedBottlenecks([...selectedBottlenecks, item]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div 
        className="relative w-full max-w-2xl bg-[#faf9f6] rounded-2xl border border-[#dedcd4] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 bg-[#111318] text-white flex items-center justify-between">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
              E-Commerce Automation Consultation
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight">
              Request a Shopify Store Audit
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-2xl sm:text-3xl font-display font-extrabold text-[#111318]">
                Audit Request Received!
              </h4>
              <p className="text-sm sm:text-base text-[#525666] max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{name || 'there'}</strong>! I will review your store metrics and prepare a customized 3-point conversion and automation action plan within 24 business hours.
              </p>
              <div className="p-4 rounded-xl bg-[#f0eee8] text-xs sm:text-sm text-[#525666] max-w-md mx-auto font-mono text-left space-y-1.5">
                <div>• Store: {storeUrl || 'myshopifystore.com'}</div>
                <div>• Monthly Revenue Tier: {monthlyRevenue}</div>
                <div>• Priority Areas: {selectedBottlenecks.join(', ')}</div>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl bg-[#111318] text-white text-xs sm:text-sm font-bold hover:bg-[#232733] min-h-[44px]"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-xs sm:text-sm text-[#525666] leading-relaxed">
                Let's identify the manual bottlenecks and conversion leaks in your current customer journey. Share a few details below to schedule an initial diagnostic review.
              </p>

              {/* Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-mono font-bold text-[#111318] uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#dedcd4] text-xs sm:text-sm text-[#111318] focus:border-[#111318] focus:outline-hidden min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-mono font-bold text-[#111318] uppercase tracking-wider mb-1.5">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@brand.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#dedcd4] text-xs sm:text-sm text-[#111318] focus:border-[#111318] focus:outline-hidden min-h-[44px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-mono font-bold text-[#111318] uppercase tracking-wider mb-1.5">
                    Shopify Store URL
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. yourbrand.com"
                    value={storeUrl}
                    onChange={(e) => setStoreUrl(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#dedcd4] text-xs sm:text-sm text-[#111318] focus:border-[#111318] focus:outline-hidden min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-mono font-bold text-[#111318] uppercase tracking-wider mb-1.5">
                    Monthly Revenue Bracket
                  </label>
                  <select
                    value={monthlyRevenue}
                    onChange={(e) => setMonthlyRevenue(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#dedcd4] text-xs sm:text-sm text-[#111318] focus:border-[#111318] focus:outline-hidden min-h-[44px]"
                  >
                    <option>$20k - $50k / month</option>
                    <option>$50k - $150k / month</option>
                    <option>$150k - $500k / month</option>
                    <option>$500k+ / month</option>
                    <option>Pre-launch / New Store</option>
                  </select>
                </div>
              </div>

              {/* Priority Friction Areas */}
              <div>
                <label className="block text-xs sm:text-sm font-mono font-bold text-[#111318] uppercase tracking-wider mb-2">
                  What processes are currently too manual or leaking revenue?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {bottlenecks.map((b) => {
                    const isChecked = selectedBottlenecks.includes(b);
                    return (
                      <button
                        type="button"
                        key={b}
                        onClick={() => toggleBottleneck(b)}
                        className={`p-3 rounded-xl text-left text-xs sm:text-sm font-medium border flex items-center justify-between transition-all min-h-[44px] ${
                          isChecked
                            ? 'bg-[#111318] text-white border-[#111318] shadow-xs'
                            : 'bg-white text-[#333744] border-[#dedcd4] hover:bg-[#edebe4]'
                        }`}
                      >
                        <span>{b}</span>
                        {isChecked && <Check className="w-4 h-4 text-emerald-400 shrink-0 ml-1" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#111318] text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#232733] transition-all shadow-sm min-h-[48px]"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Store Audit Request</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-[#737887] mt-2.5 font-mono">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% Confidential • No high-pressure sales calls</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
