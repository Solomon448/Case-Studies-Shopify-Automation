import React, { useState } from 'react';
import { 
  ArrowDown, 
  Sparkles, 
  Bot, 
  ShoppingBag, 
  ShieldCheck, 
  ArrowUpRight, 
  Smartphone, 
  Monitor, 
  Zap, 
  Layers, 
  Check, 
  Star,
  Flame,
  ChevronRight,
  TrendingUp,
  X,
  Truck,
  Info,
  Tag,
  CreditCard,
  Ruler
} from 'lucide-react';
import { projectMeta, showcaseImages } from '../data/caseStudyData';
import { NovaLogo } from './NovaLogo';

interface HeroSectionProps {
  onOpenConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenConsultation }) => {
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [demoSelectedSize, setDemoSelectedSize] = useState('M');
  const [demoAddedToCart, setDemoAddedToCart] = useState(false);
  const [selectedColorKey, setSelectedColorKey] = useState<'charcoal' | 'moss' | 'taupe'>('charcoal');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isBundleAdded, setIsBundleAdded] = useState(false);

  // Interactive Modals / Drawers
  const [isFitAdvisorOpen, setIsFitAdvisorOpen] = useState(false);
  const [fitHeight, setFitHeight] = useState('6\'1"');
  const [fitWeight, setFitWeight] = useState('185 lbs');
  const [fitPreference, setFitPreference] = useState<'relaxed' | 'tailored' | 'oversized'>('relaxed');

  const [isFastCheckoutOpen, setIsFastCheckoutOpen] = useState<string | null>(null);
  const [fastCheckoutProcessing, setFastCheckoutProcessing] = useState(false);
  const [fastCheckoutComplete, setFastCheckoutComplete] = useState(false);

  const [isShippingCalcOpen, setIsShippingCalcOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('United States');

  const [isCareGuideOpen, setIsCareGuideOpen] = useState(false);
  const [isLookbookOpen, setIsLookbookOpen] = useState(false);

  const galleryImages = [
    {
      title: 'Full Streetwear Look',
      url: showcaseImages.blackStreetwearOutfit1,
      tag: 'Primary Front Angle',
    },
    {
      title: 'Modular Streetwear Detail',
      url: showcaseImages.blackStreetwearOutfit2,
      tag: 'Macro Silhouette',
    },
    {
      title: 'Women’s Tailored Blazer & Trouser',
      url: showcaseImages.womensBlazerTrousers,
      tag: 'Editorial Capsule',
    },
    {
      title: 'Ivory Minimalist Ensemble',
      url: showcaseImages.ivoryBlazerTrousers,
      tag: 'Alternative Palette',
    },
  ];

  const colorVariants = {
    charcoal: {
      name: 'Charcoal Heather',
      hex: '#2c303b',
      sku: 'NV-MSH-04-CH',
      cardBg: 'bg-[#272c38]',
      textColor: 'text-amber-400',
      image: showcaseImages.blackStreetwearOutfit1,
    },
    moss: {
      name: 'Forest Moss',
      hex: '#3f453b',
      sku: 'NV-MSH-04-FM',
      cardBg: 'bg-[#30372d]',
      textColor: 'text-emerald-300',
      image: showcaseImages.womensBlazerTrousers,
    },
    taupe: {
      name: 'Oatmeal Taupe',
      hex: '#c8bfb0',
      sku: 'NV-MSH-04-OT',
      cardBg: 'bg-[#b8afa0]',
      textColor: 'text-slate-900',
      image: showcaseImages.ivoryBlazerTrousers,
    },
  };

  const currentColor = colorVariants[selectedColorKey];

  const handleApplyFit = (size: string) => {
    setDemoSelectedSize(size);
    setIsFitAdvisorOpen(false);
  };

  const handleTriggerFastCheckout = (provider: 'ShopPay' | 'Apple Pay') => {
    setIsFastCheckoutOpen(provider);
    setFastCheckoutProcessing(true);
    setFastCheckoutComplete(false);

    setTimeout(() => {
      setFastCheckoutProcessing(false);
      setFastCheckoutComplete(true);
    }, 900);
  };

  const hotspots = [
    {
      id: 1,
      title: 'Sticky Buy Action & Size Advisor',
      tag: 'CRO Lever',
      description: 'Persistent add-to-bag bar with integrated AI sizing calculator prevents drop-offs from sizing uncertainty.',
      pos: 'top-[42%] right-[14%]',
    },
    {
      id: 2,
      title: 'AI Style Assistant & FAQ Bot',
      tag: 'Automation',
      description: 'Context-aware 24/7 assistant answering garment drape, care guidelines, and dispatch times in under 3 seconds.',
      pos: 'bottom-[12%] right-[8%]',
    },
    {
      id: 3,
      title: 'Dynamic Free-Shipping Progress',
      tag: 'AOV Engine',
      description: 'Slide-out cart calculates remaining threshold for complimentary express delivery, driving 1-click add-on items.',
      pos: 'top-[22%] left-[16%]',
    },
    {
      id: 4,
      title: 'Instant 1-Tap ShopPay Checkout',
      tag: 'Checkout Velocity',
      description: 'Bypasses multi-field forms, accelerating mobile purchasing velocity by 60% with full biometric security.',
      pos: 'bottom-[28%] left-[22%]',
    },
  ];

  return (
    <section id="hero" className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Background Subtle Grid & Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(#dcdad0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-indigo-100/40 via-amber-50/30 to-transparent blur-3xl pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Concept Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 sm:pb-8 border-b border-[#e5e3dc] mb-8 sm:mb-12">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#5b5f6d]">
            <span className="px-2.5 py-0.5 rounded bg-[#eeece6] text-[#2d313d] font-bold border border-[#dcdad0]">
              CASE STUDY 01
            </span>
            <span className="font-semibold">NOVA WEAR FASHION E-COMMERCE</span>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5b5f6d]">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-[#2d313d]">Concept / Demo Project</span>
            <span className="text-[#8e929e] hidden sm:inline">• Illustrative Architecture</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-12">
          {/* Service Badges */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6">
            {projectMeta.tags.map((tag) => (
              <span 
                key={tag}
                className="px-3 sm:px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold bg-[#eeece6] text-[#333742] border border-[#dedcd4] hover:border-[#111318] transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-extrabold text-[#111318] tracking-tight leading-[1.06] mb-6">
            Shopify E-commerce <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#111318] via-[#2d313d] to-[#4b4f5d]">
              Conversion & Automation System
            </span>
          </h1>

          <p className="text-sm sm:text-lg lg:text-xl text-[#525666] leading-relaxed max-w-3xl mx-auto font-normal mb-8 sm:mb-10 px-2">
            {projectMeta.subtitle}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href="#journey"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#111318] text-white text-xs sm:text-sm font-bold hover:bg-[#232733] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm min-h-[44px]"
            >
              <span>Explore the System</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#automations"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl bg-[#eeece6] text-[#111318] text-xs sm:text-sm font-bold border border-[#dedcd4] hover:bg-[#e4e2da] transition-all min-h-[44px]"
            >
              <Zap className="w-4 h-4 text-amber-600" />
              <span>View 4 Core Workflows</span>
            </a>

            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl bg-white text-[#2d313d] text-xs sm:text-sm font-bold border border-[#d8d6ce] hover:border-[#111318] transition-all min-h-[44px]"
            >
              <span>Book Store Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Project Meta Bento Grid Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mb-12 sm:mb-16">
          <div className="p-4 rounded-xl bg-white border border-[#e2e0d8] shadow-xs">
            <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#737887] mb-1 font-bold">Industry</div>
            <div className="text-xs sm:text-sm font-bold text-[#111318]">Fashion E-commerce</div>
            <div className="text-[11px] sm:text-xs text-[#737887] mt-0.5">Apparel & Minimalist Activewear</div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#e2e0d8] shadow-xs">
            <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#737887] mb-1 font-bold">Platform</div>
            <div className="text-xs sm:text-sm font-bold text-[#111318]">Shopify Plus</div>
            <div className="text-[11px] sm:text-xs text-[#737887] mt-0.5">Liquid, API & Webhooks</div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#e2e0d8] shadow-xs">
            <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#737887] mb-1 font-bold">Core Services</div>
            <div className="text-xs sm:text-sm font-bold text-[#111318]">UX/UI, CRO & AI Automations</div>
            <div className="text-[11px] sm:text-xs text-[#737887] mt-0.5">Customer Journey Engineering</div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#e2e0d8] shadow-xs">
            <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#737887] mb-1 font-bold">Project Type</div>
            <div className="text-xs sm:text-sm font-bold text-emerald-700 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
              Concept / Demo Project
            </div>
            <div className="text-[11px] sm:text-xs text-[#737887] mt-0.5">Illustrative Architecture</div>
          </div>
        </div>

        {/* High-Fidelity Interactive Store Mockup Display */}
        <div className="relative rounded-2xl bg-gradient-to-b from-[#1c1f28] to-[#12141a] p-3 sm:p-5 shadow-2xl border border-[#2b2f3d]">
          {/* Mockup Header Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#2b2f3d]/70 text-slate-300 text-xs">
            {/* Mac Browser Window Dots */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <div className="ml-3 px-3 py-1 rounded-md bg-[#252a36] text-slate-300 font-mono text-[10px] sm:text-[11px] flex items-center gap-2">
                <span className="text-emerald-400">https://</span>
                <span className="truncate max-w-[200px] sm:max-w-none">novawear-official.store/products/merino-overshirt</span>
              </div>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-400 font-mono hidden md:inline">Interactive Preview</span>
              <div className="flex items-center bg-[#252a36] p-1 rounded-lg border border-[#343b4c]">
                <button
                  onClick={() => setDeviceView('desktop')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                    deviceView === 'desktop' ? 'bg-[#111318] text-white shadow-xs' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop PDP</span>
                </button>
                <button
                  onClick={() => setDeviceView('mobile')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                    deviceView === 'mobile' ? 'bg-[#111318] text-white shadow-xs' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile View</span>
                </button>
              </div>
            </div>
          </div>

          {/* Storefront Surface Mockup */}
          <div className="relative bg-[#faf9f6] text-[#111318] rounded-xl overflow-hidden shadow-inner border border-[#dedcd4]">
            {/* Top Store Announcement Bar */}
            <div className="bg-[#111318] text-white text-[10px] sm:text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2">
              <span className="text-amber-300 flex items-center gap-1 font-bold">
                <Flame className="w-3.5 h-3.5" />
                AUTUMN CAPSULE DROP
              </span>
              <span>• Complimentary worldwide express shipping on orders over $150</span>
              <span className="font-mono text-slate-400 hidden sm:inline">[Auto-applied in cart]</span>
            </div>

            {/* Store Navigation with Professional NovaLogo */}
            <div className="px-4 sm:px-8 py-3.5 bg-white border-b border-[#e8e6de] flex items-center justify-between">
              <div className="flex items-center gap-8">
                <NovaLogo size="sm" subtitleText="ARCHIVE 2026" />
                <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#4c505e]">
                  <span className="text-[#111318] border-b-2 border-[#111318] pb-1">Outerwear</span>
                  <span className="hover:text-[#111318] cursor-pointer">Knitwear</span>
                  <span className="hover:text-[#111318] cursor-pointer">Bottoms</span>
                  <span className="hover:text-[#111318] cursor-pointer">Capsules</span>
                  <span className="text-rose-600 cursor-pointer">Archive Sale</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold">
                <span className="hidden sm:flex items-center gap-1 text-slate-600 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                  USD ($)
                </span>
                <div className="flex items-center gap-2 bg-[#f0eee8] px-3.5 py-1.5 rounded-full border border-[#dedcd4]">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#111318]" />
                  <span className="font-bold text-[#111318]">{demoAddedToCart ? '1 Item' : '0'}</span>
                  {demoAddedToCart && <span className="text-[11px] text-emerald-700 font-mono font-bold">$185.00</span>}
                </div>
              </div>
            </div>

            {/* Desktop Layout vs Mobile Layout Container */}
            <div className={`transition-all duration-300 ${deviceView === 'mobile' ? 'max-w-md mx-auto py-4 px-3' : 'p-4 sm:p-8'}`}>
              <div className={`grid ${deviceView === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'} gap-8 items-start`}>
                {/* Product Imagery Column */}
                <div className={deviceView === 'mobile' ? 'col-span-1' : 'lg:col-span-7'}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Primary Hero Image with Real Photography */}
                    <div className="relative aspect-[4/5] bg-[#eeece6] rounded-xl overflow-hidden border border-[#dedcd4] flex flex-col justify-between p-3.5 group">
                      {/* Top Badges */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full bg-[#111318]/90 text-white text-[10px] font-mono tracking-wider font-bold backdrop-blur-xs">
                          ORGANIC MERINO 380GSM
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/95 text-[#111318] text-[10px] font-bold border border-[#d8d6ce] flex items-center gap-1 shadow-2xs">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                          4.9 (128 reviews)
                        </span>
                      </div>

                      {/* Main Real Image */}
                      <div className="absolute inset-0 z-0">
                        <img
                          src={galleryImages[selectedImageIndex]?.url || currentColor.image}
                          alt="NOVA WEAR Product Showcase"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                      </div>

                      {/* Bottom Image Overlay Details */}
                      <div className="relative z-10 flex items-center justify-between text-[11px] sm:text-xs text-white font-medium">
                        <div className="bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-mono">
                          <span>Model is 6'1" wearing size {demoSelectedSize}</span>
                        </div>
                        <button 
                          onClick={() => setIsLookbookOpen(true)}
                          className="bg-white/95 text-[#111318] hover:bg-white px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-bold cursor-pointer transition-colors shadow-xs"
                        >
                          View Lookbook (4 Looks)
                        </button>
                      </div>
                    </div>

                    {/* Secondary Angle + Fabric Macro & Thumbnail Switcher */}
                    <div className="space-y-3 flex flex-col justify-between">
                      {/* Secondary Photo 1 */}
                      <div className="relative aspect-[4/2.3] bg-[#eae7df] rounded-xl overflow-hidden border border-[#dedcd4] group">
                        <img
                          src={showcaseImages.blackStreetwearOutfit2}
                          alt="Modular Detail Angle"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 flex flex-col justify-between text-white">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold">
                            Alternative Angle
                          </span>
                          <div>
                            <div className="text-xs font-bold">Modular Heavyweight Twill</div>
                            <div className="text-[10px] text-slate-300">Reinforced ergonomic seam construction</div>
                          </div>
                        </div>
                      </div>

                      {/* Secondary Photo 2 (Tailored Capsule) */}
                      <div className="relative aspect-[4/2.3] bg-[#eae7df] rounded-xl overflow-hidden border border-[#dedcd4] group">
                        <img
                          src={showcaseImages.womensBlazerTrousers}
                          alt="Tailored Capsule Angle"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 flex flex-col justify-between text-white">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                            Complete Capsule Match
                          </span>
                          <div>
                            <div className="text-xs font-bold">Tailored Pleated Trouser & Blazer</div>
                            <div className="text-[10px] text-slate-300">Pairs seamlessly with overshirt</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4-Image Interactive Gallery Thumbnail Strip */}
                  <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                    <span className="text-[10px] font-mono uppercase font-bold text-[#737887] shrink-0 mr-1">
                      Angles:
                    </span>
                    {galleryImages.map((img, gIdx) => (
                      <button
                        key={gIdx}
                        onClick={() => setSelectedImageIndex(gIdx)}
                        className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                          selectedImageIndex === gIdx
                            ? 'border-[#111318] ring-2 ring-[#111318]/20 scale-105 shadow-xs'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                        title={img.title}
                      >
                        <img
                          src={img.url}
                          alt={img.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Purchasing & Conversion Levers Column */}
                <div className={deviceView === 'mobile' ? 'col-span-1' : 'lg:col-span-5'}>
                  <div className="space-y-4">
                    {/* Title, Badge & Pricing */}
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] sm:text-xs font-mono text-emerald-800 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                          IN STOCK • SHIPS IN 24H
                        </span>
                        <span className="text-xs text-[#717684] font-mono">{currentColor.sku}</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-extrabold text-[#111318] tracking-tight">
                        Merino Minimalist Overshirt
                      </h2>
                      <div className="flex items-baseline gap-3 mt-2">
                        <span className="text-2xl sm:text-3xl font-extrabold text-[#111318] font-mono">
                          ${isBundleAdded ? '315.50' : '185.00'}
                        </span>
                        <span className="text-xs sm:text-sm text-[#6e7382] line-through font-mono">
                          ${isBundleAdded ? '365.00' : '220.00'}
                        </span>
                        <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                          {isBundleAdded ? 'Bundle Deal (15% Off)' : 'Save $35 (16% Off)'}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm text-[#5e6372] mt-1.5 flex items-center gap-1.5">
                        <span>Or 4 interest-free payments of <strong className="text-[#111318]">${(isBundleAdded ? 315.5 / 4 : 185 / 4).toFixed(2)}</strong> with</span>
                        <span className="font-bold text-[#111318] px-1.5 py-0.5 rounded bg-[#eeece6] text-xs font-mono">Klarna</span>
                      </div>
                    </div>

                    {/* Color Swatches */}
                    <div className="pt-3 border-t border-[#e8e6de]">
                      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-2">
                        <span>Color: <strong className="text-[#111318]">{currentColor.name}</strong></span>
                        <span className="text-[#656a79] font-mono text-xs">3 Shades</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => setSelectedColorKey('charcoal')}
                          className={`w-8 h-8 rounded-full bg-[#2c303b] transition-all ${
                            selectedColorKey === 'charcoal' ? 'ring-2 ring-[#111318] ring-offset-2 scale-110' : 'opacity-80 hover:opacity-100'
                          }`}
                          title="Charcoal Heather"
                        />
                        <button
                          onClick={() => setSelectedColorKey('moss')}
                          className={`w-8 h-8 rounded-full bg-[#3f453b] transition-all ${
                            selectedColorKey === 'moss' ? 'ring-2 ring-[#111318] ring-offset-2 scale-110' : 'opacity-80 hover:opacity-100'
                          }`}
                          title="Forest Moss"
                        />
                        <button
                          onClick={() => setSelectedColorKey('taupe')}
                          className={`w-8 h-8 rounded-full bg-[#c8bfb0] transition-all border border-[#aaa294] ${
                            selectedColorKey === 'taupe' ? 'ring-2 ring-[#111318] ring-offset-2 scale-110' : 'opacity-80 hover:opacity-100'
                          }`}
                          title="Oatmeal Taupe"
                        />
                      </div>
                    </div>

                    {/* Interactive Size Selector & AI Sizing Lever */}
                    <div className="pt-3 border-t border-[#e8e6de]">
                      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-2">
                        <span>Select Size:</span>
                        <button 
                          onClick={() => setIsFitAdvisorOpen(true)}
                          className="text-xs sm:text-sm font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1 underline"
                        >
                          <Bot className="w-4 h-4" />
                          <span>AI Fit Advisor ({demoSelectedSize === 'M' ? '98% match for M' : `Selected: ${demoSelectedSize}`})</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-5 gap-2">
                        {['S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                          <button
                            key={sz}
                            onClick={() => setDemoSelectedSize(sz)}
                            className={`py-2.5 rounded-lg text-xs sm:text-sm font-bold font-mono transition-all border min-h-[40px] flex items-center justify-center ${
                              demoSelectedSize === sz
                                ? 'bg-[#111318] text-white border-[#111318] shadow-xs'
                                : 'bg-white text-[#2c303b] border-[#dedcd4] hover:border-[#111318]'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Add to Cart CTA & Fast Checkout */}
                    <div className="space-y-2.5 pt-3">
                      <button
                        onClick={() => {
                          setDemoAddedToCart(true);
                          setTimeout(() => setDemoAddedToCart(false), 3500);
                        }}
                        id="demo-add-to-cart-btn"
                        className={`w-full py-3.5 sm:py-4 rounded-xl font-bold text-xs sm:text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-xs min-h-[46px] ${
                          demoAddedToCart
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#111318] text-white hover:bg-[#232733] hover:shadow-md'
                        }`}
                      >
                        {demoAddedToCart ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>ADDED TO BAG • SIZE {demoSelectedSize} ({currentColor.name})</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4" />
                            <span>ADD TO BAG — ${isBundleAdded ? '315.50' : '185.00'}</span>
                          </>
                        )}
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => handleTriggerFastCheckout('ShopPay')}
                          className="py-3 rounded-xl bg-[#5a31f4] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1 hover:bg-[#4924d6] min-h-[44px]"
                        >
                          <span>Shop</span><span className="font-mono bg-white text-[#5a31f4] px-1 py-0.2 rounded text-[10px]">Pay</span>
                        </button>
                        <button 
                          onClick={() => handleTriggerFastCheckout('Apple Pay')}
                          className="py-3 rounded-xl bg-black text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1 hover:bg-slate-800 min-h-[44px]"
                        >
                          <span>Apple Pay</span>
                        </button>
                      </div>
                    </div>

                    {/* Trust Guarantees */}
                    <div className="p-3.5 rounded-xl bg-[#f0eee8] border border-[#dedcd4] grid grid-cols-2 gap-2 text-xs sm:text-sm text-[#444855]">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>30-Day Free Exchanges</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-semibold">
                        <Zap className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Dispatches in 24 Hours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Conversion Levers Banner */}
              <div className="mt-8 pt-4 border-t border-[#e8e6de] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#525666]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="font-bold text-[#111318]">4 customers viewing this piece right now</span>
                </div>
                <div className="flex items-center gap-4 text-xs sm:text-sm">
                  <button 
                    onClick={() => setIsShippingCalcOpen(true)}
                    className="underline hover:text-[#111318]"
                  >
                    Shipping Calculator
                  </button>
                  <button 
                    onClick={() => setIsCareGuideOpen(true)}
                    className="underline hover:text-[#111318]"
                  >
                    Garment Care Guide
                  </button>
                  <button 
                    onClick={() => setIsBundleAdded(!isBundleAdded)}
                    className={`underline font-bold transition-colors ${isBundleAdded ? 'text-emerald-700' : 'text-[#111318] hover:text-indigo-700'}`}
                  >
                    {isBundleAdded ? '✓ Bundle Applied (+$130.50)' : 'Complete The Look (+10% off)'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Conversion Hotspot Callouts */}
          <div className="mt-4 pt-3 border-t border-[#2b2f3d]/70 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
              <span className="font-mono text-xs text-slate-300">Conversion Hotspots: Click to inspect rationale</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {hotspots.map((hs) => (
                <button
                  key={hs.id}
                  onClick={() => setActiveHotspot(activeHotspot === hs.id ? null : hs.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    activeHotspot === hs.id
                      ? 'bg-amber-400 text-[#111318] border-amber-300 shadow-sm'
                      : 'bg-[#252a36] text-slate-300 border-[#384155] hover:border-slate-400'
                  }`}
                >
                  #{hs.id} {hs.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Hotspot Modal / Inspector */}
          {activeHotspot && (
            <div className="mt-3 p-4 rounded-xl bg-[#1e2330] border border-amber-400/40 text-slate-200 text-xs sm:text-sm flex items-start justify-between gap-4 animate-in fade-in slide-in-from-top-1">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 font-mono text-[10px] sm:text-xs font-bold">
                    {hotspots.find(h => h.id === activeHotspot)?.tag}
                  </span>
                  <span className="font-bold text-white text-sm sm:text-base">
                    {hotspots.find(h => h.id === activeHotspot)?.title}
                  </span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {hotspots.find(h => h.id === activeHotspot)?.description}
                </p>
              </div>
              <button
                onClick={() => setActiveHotspot(null)}
                className="text-slate-400 hover:text-white px-2.5 py-1.5 rounded-lg bg-[#2b3244] font-bold text-xs"
              >
                Close
              </button>
            </div>
          )}
        </div>

        {/* 1. AI Fit Advisor Interactive Modal */}
        {isFitAdvisorOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-[#dedcd4] max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-[#eeece6]">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-[#111318]">AI Sizing & Fit Advisor</h3>
                    <p className="text-xs text-[#616675]">Calculated against 380 GSM merino shrinkage tolerances</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsFitAdvisorOpen(false)}
                  className="p-2 rounded-lg text-[#616675] hover:text-[#111318] hover:bg-[#f0eee8]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="font-semibold text-[#111318] block mb-1">Your Height:</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {['5\'8"', '5\'10"', '6\'0"', '6\'2"'].map((h) => (
                      <button
                        key={h}
                        onClick={() => setFitHeight(h)}
                        className={`py-2 rounded-lg font-mono font-bold border transition-all ${
                          fitHeight === h ? 'bg-[#111318] text-white border-[#111318]' : 'bg-[#faf9f6] text-[#333] border-[#dedcd4]'
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#111318] block mb-1">Your Weight:</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {['155 lbs', '170 lbs', '185 lbs', '205 lbs'].map((w) => (
                      <button
                        key={w}
                        onClick={() => setFitWeight(w)}
                        className={`py-2 rounded-lg font-mono font-bold border transition-all ${
                          fitWeight === w ? 'bg-[#111318] text-white border-[#111318]' : 'bg-[#faf9f6] text-[#333] border-[#dedcd4]'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#111318] block mb-1">Fit Preference:</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'tailored', label: 'Tailored' },
                      { id: 'relaxed', label: 'Relaxed (Intended)' },
                      { id: 'oversized', label: 'Oversized' },
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setFitPreference(p.id as any)}
                        className={`py-2 rounded-lg text-xs font-bold border transition-all ${
                          fitPreference === p.id ? 'bg-indigo-700 text-white border-indigo-700' : 'bg-[#faf9f6] text-[#333] border-[#dedcd4]'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recommendation Box */}
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-900 mb-1">
                    <span>AI Fit Recommendation:</span>
                    <span className="bg-emerald-200/80 px-2 py-0.5 rounded">99.2% Accuracy Match</span>
                  </div>
                  <div className="font-display font-extrabold text-xl text-emerald-950">
                    Recommended Size: {fitPreference === 'tailored' ? 'S' : fitPreference === 'oversized' ? 'L' : 'M'}
                  </div>
                  <p className="text-xs text-emerald-800 mt-1">
                    Provides the intended drop-shoulder drape with freedom of movement over lightweight knitwear.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  onClick={() => handleApplyFit(fitPreference === 'tailored' ? 'S' : fitPreference === 'oversized' ? 'L' : 'M')}
                  className="flex-1 py-3 rounded-xl bg-[#111318] text-white font-bold text-xs sm:text-sm hover:bg-[#232733]"
                >
                  Apply Size {fitPreference === 'tailored' ? 'S' : fitPreference === 'oversized' ? 'L' : 'M'} to Storefront
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. Fast 1-Tap Biometric Checkout Demo Sheet */}
        {isFastCheckoutOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-[#dedcd4] max-w-sm w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 text-center">
              <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-700 mx-auto flex items-center justify-center font-bold text-lg">
                <Zap className="w-6 h-6 text-amber-500" />
              </div>

              <div>
                <h3 className="font-display font-extrabold text-xl text-[#111318]">
                  {isFastCheckoutOpen} 1-Tap Checkout
                </h3>
                <p className="text-xs text-[#616675] mt-1">
                  Simulated biometric authorization flow
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#faf9f6] border border-[#dedcd4] text-left text-xs font-mono space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#737887]">Item:</span>
                  <span className="font-bold text-[#111318]">Merino Overshirt (Size {demoSelectedSize})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#737887]">Colorway:</span>
                  <span className="font-bold text-[#111318]">{currentColor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#737887]">Delivery:</span>
                  <span className="font-bold text-emerald-700">Free Express (2-3 Days)</span>
                </div>
                <div className="pt-2 border-t border-[#e8e6de] flex justify-between text-sm font-bold">
                  <span>Total Authorized:</span>
                  <span>${isBundleAdded ? '315.50' : '185.00'} USD</span>
                </div>
              </div>

              {fastCheckoutProcessing ? (
                <div className="py-3 text-xs font-mono text-indigo-700 font-bold animate-pulse flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping" />
                  <span>Verifying Biometric Token & Shopify Webhook...</span>
                </div>
              ) : fastCheckoutComplete ? (
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-bold space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-emerald-700">
                    <Check className="w-4 h-4 text-emerald-600 font-extrabold" />
                    <span>Payment Authorized in 0.8s!</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#555] font-normal">
                    Order #NV-9241 created • Triggering Klaviyo confirmation workflow.
                  </div>
                </div>
              ) : null}

              <button
                onClick={() => setIsFastCheckoutOpen(null)}
                className="w-full py-2.5 rounded-xl bg-[#111318] text-white font-bold text-xs sm:text-sm"
              >
                Close Checkout Simulation
              </button>
            </div>
          </div>
        )}

        {/* 3. Shipping Calculator Modal */}
        {isShippingCalcOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-[#dedcd4] max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-[#eeece6]">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-indigo-700" />
                  <h3 className="font-display font-extrabold text-lg text-[#111318]">Global Shipping Calculator</h3>
                </div>
                <button onClick={() => setIsShippingCalcOpen(false)} className="text-[#777] hover:text-[#111318]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="font-semibold text-[#111318] block mb-1">Destination Country:</label>
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#faf9f6] border border-[#dedcd4] font-semibold text-[#111318]"
                  >
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>European Union</option>
                    <option>Australia</option>
                    <option>Japan</option>
                  </select>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                  <div className="flex items-center justify-between font-bold text-emerald-950">
                    <span>Express Air Courier (FedEx / DHL)</span>
                    <span className="font-mono text-emerald-700">FREE ($0.00)</span>
                  </div>
                  <div className="text-xs text-emerald-800">
                    Your cart exceeds the $150 threshold. Estimated delivery to <strong>{selectedCountry}</strong>: <strong>2-4 Business Days</strong> with live GPS dispatch tracking.
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsShippingCalcOpen(false)}
                className="w-full py-2.5 rounded-xl bg-[#111318] text-white font-bold text-xs sm:text-sm"
              >
                Got It
              </button>
            </div>
          </div>
        )}

        {/* 4. Garment Care Guide Modal */}
        {isCareGuideOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-[#dedcd4] max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-[#eeece6]">
                <div className="flex items-center gap-2">
                  <Info className="w-5 h-5 text-amber-600" />
                  <h3 className="font-display font-extrabold text-lg text-[#111318]">380 GSM Merino Care Protocol</h3>
                </div>
                <button onClick={() => setIsCareGuideOpen(false)} className="text-[#777] hover:text-[#111318]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-[#333]">
                <div className="p-3 rounded-xl bg-[#faf9f6] border border-[#dedcd4]">
                  <strong className="text-[#111318] block mb-0.5">1. Washing:</strong>
                  <span>Hand wash cold or gentle wool cycle (max 30°C / 86°F) using pH-neutral wool detergent.</span>
                </div>
                <div className="p-3 rounded-xl bg-[#faf9f6] border border-[#dedcd4]">
                  <strong className="text-[#111318] block mb-0.5">2. Drying:</strong>
                  <span>Lay flat on a clean towel to dry. Never tumble dry or hang while wet to protect silhouette drape.</span>
                </div>
                <div className="p-3 rounded-xl bg-[#faf9f6] border border-[#dedcd4]">
                  <strong className="text-[#111318] block mb-0.5">3. Storage:</strong>
                  <span>Store folded with natural cedar blocks to maintain fiber density and prevent moth damage.</span>
                </div>
              </div>

              <button
                onClick={() => setIsCareGuideOpen(false)}
                className="w-full py-2.5 rounded-xl bg-[#111318] text-white font-bold text-xs sm:text-sm"
              >
                Close Care Guide
              </button>
            </div>
          </div>
        )}

        {/* 5. Lookbook Capsule Modal */}
        {isLookbookOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-[#181d27] text-white rounded-2xl border border-[#2b3345] max-w-2xl w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-[#2b3345]">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-white">FW26 Editorial Lookbook</h3>
                  <p className="text-xs text-slate-400 font-mono">NOVA WEAR Capsule 04 • Architectural Minimalist Silhouettes</p>
                </div>
                <button onClick={() => setIsLookbookOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-[60vh] overflow-y-auto pr-1">
                {/* Look 1 */}
                <div className="relative aspect-[3/4] bg-[#272c38] rounded-xl overflow-hidden border border-slate-700 group">
                  <img
                    src={showcaseImages.blackStreetwearOutfit1}
                    alt="Look 01: Streetwear Overshirt"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-3 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-amber-400 font-bold bg-black/60 px-2 py-0.5 rounded w-fit">
                      LOOK 01 • STREETWEAR
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">Merino Overshirt (Charcoal)</div>
                      <div className="text-[10px] text-slate-300">Paired with relaxed twill bottoms</div>
                    </div>
                  </div>
                </div>

                {/* Look 2 */}
                <div className="relative aspect-[3/4] bg-[#30372d] rounded-xl overflow-hidden border border-slate-700 group">
                  <img
                    src={showcaseImages.womensBlazerTrousers}
                    alt="Look 02: Tailored Suit"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-3 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-emerald-300 font-bold bg-black/60 px-2 py-0.5 rounded w-fit">
                      LOOK 02 • TAILORING
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">Tailored Blazer & Trouser</div>
                      <div className="text-[10px] text-slate-300">Olive wool-blend silhouette</div>
                    </div>
                  </div>
                </div>

                {/* Look 3 */}
                <div className="relative aspect-[3/4] bg-[#272c38] rounded-xl overflow-hidden border border-slate-700 group">
                  <img
                    src={showcaseImages.ivoryBlazerTrousers}
                    alt="Look 03: Ivory Ensemble"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-3 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-amber-200 font-bold bg-black/60 px-2 py-0.5 rounded w-fit">
                      LOOK 03 • MINIMALIST
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">Ivory Suiting Ensemble</div>
                      <div className="text-[10px] text-slate-300">Architectural loose drape</div>
                    </div>
                  </div>
                </div>

                {/* Look 4 */}
                <div className="relative aspect-[3/4] bg-[#272c38] rounded-xl overflow-hidden border border-slate-700 group">
                  <img
                    src={showcaseImages.blackStreetwearOutfit2}
                    alt="Look 04: Modular Jacket"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-3 flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-indigo-300 font-bold bg-black/60 px-2 py-0.5 rounded w-fit">
                      LOOK 04 • MODULAR
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">Carbon Modular Jacket</div>
                      <div className="text-[10px] text-slate-300">Weatherproof tech construction</div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsLookbookOpen(false)}
                className="w-full py-3 rounded-xl bg-white text-[#111318] font-bold text-xs sm:text-sm hover:bg-amber-300"
              >
                Back to Product View
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

