import React, { useState } from 'react';
import { 
  Layout, 
  Layers, 
  Eye, 
  ShoppingBag, 
  Smartphone, 
  Check, 
  Sparkles, 
  Star, 
  ShieldCheck, 
  Flame, 
  ArrowRight,
  TrendingUp,
  Tag,
  Clock,
  SlidersHorizontal,
  ChevronDown,
  Plus,
  Minus,
  Trash2,
  X,
  Ruler,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { storeViews, showcaseImages, caseStudyProducts } from '../data/caseStudyData';
import { NovaLogo } from './NovaLogo';

interface CartItem {
  id: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  image?: string;
}

export const ShopifyStoreDesign: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'collection' | 'pdp' | 'cart' | 'mobile'>('pdp');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedPdpImage, setSelectedPdpImage] = useState<string>(showcaseImages.blackStreetwearOutfit1);
  const [pdpAddedFeedback, setPdpAddedFeedback] = useState(false);
  const [isBundleAdded, setIsBundleAdded] = useState(false);
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [specsUnit, setSpecsUnit] = useState<'in' | 'cm'>('in');
  const [isLookbookModalOpen, setIsLookbookModalOpen] = useState(false);

  // Collection State
  const [selectedCategory, setSelectedCategory] = useState('Outerwear');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'bestsellers'>('featured');
  const [activeFilters, setActiveFilters] = useState<{ sizeL: boolean; charcoal: boolean; inStockOnly: boolean; under200: boolean }>({
    sizeL: true,
    charcoal: true,
    inStockOnly: false,
    under200: false,
  });

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { 
      id: 'c1', 
      name: 'Merino Minimalist Overshirt', 
      variant: 'Size: M • Charcoal Heather', 
      price: 185, 
      qty: 1,
      image: showcaseImages.blackStreetwearOutfit1
    }
  ]);
  const [isUpsellAdded, setIsUpsellAdded] = useState(false);
  const [cartCheckoutState, setCartCheckoutState] = useState<string | null>(null);

  const rawProducts = [
    {
      id: 'p1',
      name: 'Merino Minimalist Overshirt',
      price: 185,
      category: 'Outerwear',
      tag: 'BESTSELLER',
      tagColor: 'bg-[#111318] text-white',
      stockStatus: 'IN STOCK (S, M, L)',
      stockColor: 'text-emerald-700',
      sizes: ['S', 'M', 'L'],
      color: 'Charcoal Onyx',
      rating: 4.9,
      image: showcaseImages.blackStreetwearOutfit1,
      secondaryImage: showcaseImages.blackStreetwearOutfit2,
    },
    {
      id: 'p2',
      name: 'Structured Double Twill Ensemble',
      price: 240,
      category: 'Outerwear',
      tag: 'LOW STOCK',
      tagColor: 'bg-amber-500 text-slate-950',
      stockStatus: 'ONLY 3 LEFT IN M',
      stockColor: 'text-amber-700',
      sizes: ['M', 'L', 'XL'],
      color: 'Oatmeal Ivory',
      rating: 4.8,
      image: showcaseImages.ivoryBlazerTrousers,
      secondaryImage: showcaseImages.womensBlazerTrousers,
    },
    {
      id: 'p3',
      name: 'Architectural Pleated Trouser & Blazer',
      price: 275,
      category: 'Tailoring',
      tag: 'CAPSULE DROP',
      tagColor: 'bg-indigo-700 text-white',
      stockStatus: 'IN STOCK (All Sizes)',
      stockColor: 'text-emerald-700',
      sizes: ['S', 'M', 'L', 'XL'],
      color: 'Olive Moss',
      rating: 4.9,
      image: showcaseImages.womensBlazerTrousers,
      secondaryImage: showcaseImages.ivoryBlazerTrousers,
    },
    {
      id: 'p4',
      name: 'Heavyweight Modular Streetwear Jacket',
      price: 195,
      category: 'Outerwear',
      tag: 'RESTOCKED',
      tagColor: 'bg-[#272c38] text-amber-300',
      stockStatus: 'RESTOCKED TODAY',
      stockColor: 'text-emerald-700',
      sizes: ['S', 'M', 'L'],
      color: 'Carbon Tech',
      rating: 5.0,
      image: showcaseImages.blackStreetwearOutfit2,
      secondaryImage: showcaseImages.blackStreetwearOutfit1,
    },
  ];

  // Filter & sort products
  let filteredProducts = rawProducts.filter(p => {
    if (activeFilters.inStockOnly && p.stockStatus.includes('ONLY 3')) return true;
    if (activeFilters.under200 && p.price > 200) return false;
    return true;
  });

  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'bestsellers') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  // Cart Calculations
  const itemsSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0) + (isUpsellAdded ? 18 : 0);
  const freeShippingThreshold = 150;
  const isFreeShippingUnlocked = itemsSubtotal >= freeShippingThreshold;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - itemsSubtotal);
  const shippingPercentage = Math.min(100, (itemsSubtotal / freeShippingThreshold) * 100);

  const updateItemQty = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const removeCartItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handlePdpAddToCart = () => {
    setPdpAddedFeedback(true);
    const existing = cartItems.find(i => i.id === 'c1');
    if (existing) {
      setCartItems(prev => prev.map(i => i.id === 'c1' ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCartItems(prev => [
        ...prev, 
        { 
          id: 'c1', 
          name: 'Merino Minimalist Overshirt', 
          variant: `Size: ${selectedSize} • Charcoal`, 
          price: 185, 
          qty: 1,
          image: showcaseImages.blackStreetwearOutfit1
        }
      ]);
    }
    setTimeout(() => setPdpAddedFeedback(false), 3000);
  };

  const handleAddBundleToCart = () => {
    setIsBundleAdded(true);
    const hasTrouser = cartItems.some(i => i.id === 'c-bundle');
    if (!hasTrouser) {
      setCartItems(prev => [
        ...prev, 
        { 
          id: 'c-bundle', 
          name: 'Architectural Tailored Trouser (Bundle Deal)', 
          variant: 'Size: 32 • Olive Sage', 
          price: 130.5, 
          qty: 1,
          image: showcaseImages.womensBlazerTrousers
        }
      ]);
    }
  };

  const currentView = storeViews.find(v => v.id === activeTab) || storeViews[2];

  const pdpGalleryThumbnails = [
    { title: 'Front Overshirt Look', url: showcaseImages.blackStreetwearOutfit1 },
    { title: 'Modular Seam Macro', url: showcaseImages.blackStreetwearOutfit2 },
    { title: 'Tailored Ensemble Match', url: showcaseImages.womensBlazerTrousers },
    { title: 'Ivory Alternative Suiting', url: showcaseImages.ivoryBlazerTrousers },
  ];

  return (
    <section id="store-design" className="py-20 md:py-28 bg-[#faf9f6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-[#616675] uppercase tracking-wider mb-2 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#111318]" />
            05 / Storefront UX & Conversion Engineering
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-[#111318] tracking-tight mb-4 leading-tight">
            Shopify Store Design System
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#515564] leading-relaxed">
            Every screen across the NOVA WEAR storefront was engineered to balance minimalist aesthetic elegance with uncompromising conversion rate optimization.
          </p>
        </div>

        {/* View Selection Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-8 p-1.5 bg-[#eeece6] rounded-2xl border border-[#dedcd4] max-w-full overflow-x-auto">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[44px] whitespace-nowrap ${
              activeTab === 'home'
                ? 'bg-[#111318] text-white shadow-xs'
                : 'text-[#4c505e] hover:text-[#111318] hover:bg-[#e4e2da]'
            }`}
          >
            <Layout className="w-4 h-4" />
            <span>01. Homepage</span>
          </button>

          <button
            onClick={() => setActiveTab('collection')}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[44px] whitespace-nowrap ${
              activeTab === 'collection'
                ? 'bg-[#111318] text-white shadow-xs'
                : 'text-[#4c505e] hover:text-[#111318] hover:bg-[#e4e2da]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>02. Collection Page</span>
          </button>

          <button
            onClick={() => setActiveTab('pdp')}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[44px] whitespace-nowrap ${
              activeTab === 'pdp'
                ? 'bg-[#111318] text-white shadow-xs'
                : 'text-[#4c505e] hover:text-[#111318] hover:bg-[#e4e2da]'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>03. Product Page (PDP)</span>
          </button>

          <button
            onClick={() => setActiveTab('cart')}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[44px] whitespace-nowrap ${
              activeTab === 'cart'
                ? 'bg-[#111318] text-white shadow-xs'
                : 'text-[#4c505e] hover:text-[#111318] hover:bg-[#e4e2da]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>04. Smart Cart Drawer ({cartItems.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('mobile')}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[44px] whitespace-nowrap ${
              activeTab === 'mobile'
                ? 'bg-[#111318] text-white shadow-xs'
                : 'text-[#4c505e] hover:text-[#111318] hover:bg-[#e4e2da]'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>05. Mobile UX</span>
          </button>
        </div>

        {/* Interactive Store View Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: View Mockup Representation */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#dedcd4] shadow-md overflow-hidden">
            {/* Top Browser Bar */}
            <div className="bg-[#1e2330] text-slate-300 px-4 py-3 flex items-center justify-between border-b border-[#2d3446] text-xs">
              <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                <span className="ml-2 text-slate-300 font-semibold">NOVA WEAR / {currentView.name.toUpperCase()}</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-[#2b3345] text-slate-300 font-mono text-[10px] sm:text-xs font-bold">
                Live Shopify Component
              </span>
            </div>

            {/* TAB 1: HOMEPAGE MOCKUP */}
            {activeTab === 'home' && (
              <div className="p-4 sm:p-6 space-y-6 bg-[#faf9f6]">
                {/* Hero Editorial Drop with Real Photography */}
                <div className="relative rounded-xl overflow-hidden bg-[#272c38] text-white p-6 sm:p-8 flex flex-col justify-between min-h-[300px] border border-slate-700 group">
                  <div className="absolute inset-0 z-0">
                    <img
                      src={showcaseImages.womensBlazerTrousers}
                      alt="NOVA WEAR Editorial FW26"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top opacity-65 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
                  </div>

                  <div className="relative z-10 flex items-center justify-between">
                    <NovaLogo variant="light" size="sm" subtitleText="CAPSULE DROP 04" />
                    <span className="text-xs text-amber-300 font-mono font-bold bg-black/50 px-2.5 py-1 rounded backdrop-blur-xs">
                      FW26 ARCHIVE
                    </span>
                  </div>

                  <div className="relative z-10 mt-6">
                    <h3 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight mb-2 text-white">
                      Structural Minimalism & Heavy Knitwear
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 max-w-md mb-5 leading-relaxed">
                      Crafted from organic 380 GSM merino wool and tailored Japanese twill for architectural silhouette.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <button 
                        onClick={() => {
                          setSelectedCategory('Outerwear');
                          setActiveTab('collection');
                        }}
                        className="px-4 sm:px-5 py-2.5 rounded-xl bg-white text-[#111318] text-xs sm:text-sm font-bold hover:bg-slate-100 min-h-[40px] shadow-xs cursor-pointer"
                      >
                        Shop Outerwear
                      </button>
                      <button 
                        onClick={() => setIsLookbookModalOpen(true)}
                        className="px-4 sm:px-5 py-2.5 rounded-xl bg-black/40 backdrop-blur-xs text-white border border-white/40 text-xs sm:text-sm font-semibold hover:bg-black/60 min-h-[40px] cursor-pointer"
                      >
                        View Editorial Lookbook (4 Looks)
                      </button>
                    </div>
                  </div>
                </div>

                {/* Instant Category Chips */}
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#676c7c] mb-2 font-bold">
                    Instant Category Navigation (Thumb Zone)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs sm:text-sm font-bold">
                    {[
                      { name: 'Outerwear', count: 18 },
                      { name: 'Knitwear', count: 24 },
                      { name: 'Trousers', count: 12 },
                      { name: 'Archive', count: 8, color: 'text-rose-700' },
                    ].map((cat) => (
                      <button
                        key={cat.name}
                        onClick={() => {
                          setSelectedCategory(cat.name);
                          setActiveTab('collection');
                        }}
                        className={`p-3 rounded-xl bg-white border transition-all cursor-pointer shadow-2xs ${
                          selectedCategory === cat.name ? 'border-[#111318] ring-1 ring-[#111318]' : 'border-[#dedcd4] hover:border-[#111318]'
                        } ${cat.color || 'text-[#111318]'}`}
                      >
                        {cat.name} ({cat.count})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Social Proof Stats Ribbon */}
                <div className="p-4 rounded-xl bg-white border border-[#dedcd4] grid grid-cols-3 gap-2 text-center text-xs sm:text-sm">
                  <div>
                    <div className="font-extrabold text-[#111318] font-mono text-sm sm:text-base">4.9 / 5.0</div>
                    <div className="text-[10px] sm:text-xs text-[#6d7281] mt-0.5">Verified Buyer Reviews</div>
                  </div>
                  <div className="border-x border-[#eeece6]">
                    <div className="font-extrabold text-[#111318] font-mono text-sm sm:text-base">30-Day</div>
                    <div className="text-[10px] sm:text-xs text-[#6d7281] mt-0.5">Complimentary Exchange</div>
                  </div>
                  <div>
                    <div className="font-extrabold text-emerald-700 font-mono text-sm sm:text-base">Free Express</div>
                    <div className="text-[10px] sm:text-xs text-[#6d7281] mt-0.5">Orders over $150</div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: COLLECTION PAGE MOCKUP */}
            {activeTab === 'collection' && (
              <div className="p-4 sm:p-6 space-y-4 bg-[#faf9f6]">
                {/* Filter and Sorting Header */}
                <div className="flex flex-wrap items-center justify-between p-3.5 rounded-xl bg-white border border-[#dedcd4] gap-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#111318]">
                    <SlidersHorizontal className="w-4 h-4 text-indigo-700" />
                    <span>Filter: {selectedCategory} ({filteredProducts.length} items)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#525666] font-semibold">
                    <span>Sort:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="bg-[#faf9f6] border border-[#dedcd4] rounded-lg px-2 py-1 text-xs font-bold text-[#111318]"
                    >
                      <option value="featured">Featured</option>
                      <option value="bestsellers">Bestsellers</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>
                </div>

                {/* Fast Facet Chips */}
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setActiveFilters(prev => ({ ...prev, sizeL: !prev.sizeL }))}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      activeFilters.sizeL ? 'bg-[#111318] text-white' : 'bg-white text-[#666] border border-[#dedcd4]'
                    }`}
                  >
                    Size: L {activeFilters.sizeL ? '✕' : '+'}
                  </button>
                  <button
                    onClick={() => setActiveFilters(prev => ({ ...prev, charcoal: !prev.charcoal }))}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      activeFilters.charcoal ? 'bg-[#111318] text-white' : 'bg-white text-[#666] border border-[#dedcd4]'
                    }`}
                  >
                    Color: Charcoal {activeFilters.charcoal ? '✕' : '+'}
                  </button>
                  <button
                    onClick={() => setActiveFilters(prev => ({ ...prev, inStockOnly: !prev.inStockOnly }))}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      activeFilters.inStockOnly ? 'bg-emerald-700 text-white' : 'bg-white text-[#525666] border border-[#dedcd4]'
                    }`}
                  >
                    In Stock Only (14)
                  </button>
                  <button
                    onClick={() => setActiveFilters(prev => ({ ...prev, under200: !prev.under200 }))}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      activeFilters.under200 ? 'bg-indigo-700 text-white' : 'bg-white text-[#525666] border border-[#dedcd4]'
                    }`}
                  >
                    Under $200
                  </button>
                </div>

                {/* 2-Column Product Grid with Real Photography */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {filteredProducts.map((prod) => (
                    <div key={prod.id} className="p-3 bg-white rounded-xl border border-[#dedcd4] shadow-2xs space-y-2.5 hover:border-[#111318] transition-all group">
                      <div className="relative aspect-[4/4.5] bg-[#eeece6] rounded-xl overflow-hidden border border-[#e8e6de]">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider shadow-xs ${prod.tagColor}`}>
                          {prod.tag}
                        </span>
                        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 backdrop-blur-xs text-white text-[10px] font-mono">
                          ★ {prod.rating}
                        </div>
                      </div>

                      <div>
                        <div className={`text-[10px] sm:text-xs font-mono font-bold ${prod.stockColor}`}>
                          ● {prod.stockStatus}
                        </div>
                        <div className="font-bold text-sm text-[#111318] truncate mt-0.5">{prod.name}</div>
                        <div className="text-sm font-mono font-bold text-[#111318] mt-0.5">${prod.price.toFixed(2)}</div>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-[#f0eee8]">
                        <div className="flex items-center gap-1">
                          {prod.sizes.map(s => (
                            <span key={s} className="px-1.5 py-0.5 rounded bg-[#f0eee8] text-[10px] font-mono font-bold text-[#333]">
                              {s}
                            </span>
                          ))}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedPdpImage(prod.image);
                            setActiveTab('pdp');
                          }}
                          className="text-xs font-bold text-indigo-700 hover:text-indigo-950 flex items-center gap-0.5 cursor-pointer"
                        >
                          <span>Inspect PDP</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: PRODUCT PAGE (PDP) MOCKUP */}
            {activeTab === 'pdp' && (
              <div className="p-4 sm:p-6 space-y-4 bg-[#faf9f6]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  {/* Left PDP Gallery with Real Photography */}
                  <div className="space-y-2.5">
                    <div className="relative aspect-[4/5] bg-[#eeece6] rounded-xl overflow-hidden border border-[#dedcd4] flex flex-col justify-between p-3.5 group">
                      <div className="absolute inset-0 z-0">
                        <img
                          src={selectedPdpImage}
                          alt="NOVA WEAR Product PDP"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
                      </div>

                      <div className="relative z-10 flex items-center justify-between">
                        <NovaLogo variant="light" size="sm" subtitleText="ARCHIVE 2026" />
                        <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-white text-[10px] font-mono font-bold">
                          100% ORGANIC
                        </span>
                      </div>

                      <div className="relative z-10 text-[10px] sm:text-xs text-white text-center font-mono font-medium bg-black/60 backdrop-blur-xs py-1 rounded">
                        Tap angle thumbnails below to switch look
                      </div>
                    </div>

                    {/* Angle Switcher Thumbnails */}
                    <div className="grid grid-cols-4 gap-2">
                      {pdpGalleryThumbnails.map((thumb, tIdx) => (
                        <button
                          key={tIdx}
                          onClick={() => setSelectedPdpImage(thumb.url)}
                          className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            selectedPdpImage === thumb.url
                              ? 'border-[#111318] ring-2 ring-[#111318]/20 scale-105'
                              : 'border-transparent opacity-70 hover:opacity-100'
                          }`}
                          title={thumb.title}
                        >
                          <img
                            src={thumb.url}
                            alt={thumb.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right PDP Buy Actions */}
                  <div className="space-y-3.5">
                    <div>
                      <span className="text-[10px] sm:text-xs font-mono text-emerald-800 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                        IN STOCK • READY TO SHIP
                      </span>
                      <h4 className="font-display font-extrabold text-base sm:text-lg text-[#111318] mt-1.5">
                        Merino Minimalist Overshirt
                      </h4>
                      <div className="text-lg font-mono font-extrabold text-[#111318] mt-0.5">$185.00</div>
                    </div>

                    {/* Sizing Advisor Bar */}
                    <div className="p-3 rounded-xl bg-indigo-50/80 border border-indigo-200 text-xs">
                      <div className="flex items-center justify-between text-indigo-950 font-bold mb-1">
                        <span>AI Size Advisor:</span>
                        <span className="text-xs font-mono text-indigo-700">98% Fit Match</span>
                      </div>
                      <p className="text-xs text-indigo-900 leading-relaxed">
                        Based on your profile, <strong>Size {selectedSize}</strong> gives the intended architectural drape.
                      </p>
                    </div>

                    {/* Size Selector */}
                    <div>
                      <div className="text-xs font-semibold text-[#4f5362] mb-1.5 flex justify-between">
                        <span>Size:</span>
                        <button 
                          onClick={() => setIsSpecsOpen(true)}
                          className="underline cursor-pointer font-bold text-indigo-700 hover:text-indigo-900 flex items-center gap-1"
                        >
                          <Ruler className="w-3 h-3" />
                          <span>Specs Chart</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-5 gap-1.5">
                        {['S', 'M', 'L', 'XL', 'XXL'].map(s => (
                          <button
                            key={s}
                            onClick={() => setSelectedSize(s)}
                            className={`py-2 rounded-lg text-xs sm:text-sm font-mono font-bold border transition-all ${
                              selectedSize === s ? 'bg-[#111318] text-white border-[#111318]' : 'bg-white text-[#2a2e3a] border-[#dedcd4]'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sticky Action CTA */}
                    <button 
                      onClick={handlePdpAddToCart}
                      className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xs min-h-[44px] cursor-pointer ${
                        pdpAddedFeedback ? 'bg-emerald-600 text-white' : 'bg-[#111318] text-white hover:bg-[#232733]'
                      }`}
                    >
                      {pdpAddedFeedback ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Cart! (Size {selectedSize})</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Add to Bag ($185.00)</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Complete the look bundle lever */}
                <div className="p-3.5 rounded-xl bg-white border border-[#dedcd4] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={showcaseImages.womensBlazerTrousers}
                      alt="Pleated Trouser Bundle"
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-lg object-cover border border-[#dedcd4]"
                    />
                    <div>
                      <div className="font-bold text-[#111318] flex items-center gap-1.5">
                        <Tag className="w-4 h-4 text-amber-600" />
                        <span>Complete the Look (Save 10%)</span>
                      </div>
                      <div className="text-xs text-[#636777] mt-0.5">Add Architectural Trouser ($145) for +$130.50</div>
                    </div>
                  </div>
                  <button 
                    onClick={handleAddBundleToCart}
                    className={`px-3.5 py-2 rounded-lg font-bold text-xs border transition-all cursor-pointer ${
                      isBundleAdded ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-[#f0eee8] text-[#111318] border-[#dedcd4] hover:bg-[#e4e2da]'
                    }`}
                  >
                    {isBundleAdded ? '✓ Bundle Added' : '+ Add Bundle'}
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: SMART CART DRAWER MOCKUP */}
            {activeTab === 'cart' && (
              <div className="p-4 sm:p-6 space-y-4 bg-[#faf9f6]">
                <div className="max-w-md mx-auto bg-white rounded-2xl border border-[#dedcd4] p-5 shadow-sm space-y-4">
                  {/* Cart Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#eeece6]">
                    <div className="font-bold text-sm sm:text-base text-[#111318] flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4" />
                      <span>Your Bag ({cartItems.reduce((acc, i) => acc + i.qty, 0)} items)</span>
                    </div>
                    <span className={`text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded border ${
                      isFreeShippingUnlocked ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-amber-700 bg-amber-50 border-amber-200'
                    }`}>
                      {isFreeShippingUnlocked ? '● FREE SHIPPING UNLOCKED' : `● ADD $${amountToFreeShipping.toFixed(2)} FOR FREE SHIPPING`}
                    </span>
                  </div>

                  {/* Free Shipping Progress Bar */}
                  <div className={`p-3 rounded-xl border text-xs ${isFreeShippingUnlocked ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
                    <div className="flex justify-between font-bold mb-1.5 text-xs">
                      <span>{isFreeShippingUnlocked ? 'Free Express Shipping Unlocked!' : `Add $${amountToFreeShipping.toFixed(2)} for Free Shipping`}</span>
                      <span className="font-mono">${itemsSubtotal.toFixed(2)} / $150.00</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${isFreeShippingUnlocked ? 'bg-emerald-600' : 'bg-amber-500'}`} 
                        style={{ width: `${shippingPercentage}%` }} 
                      />
                    </div>
                  </div>

                  {/* Cart Items List with Real Product Images */}
                  <div className="space-y-3 divide-y divide-[#f0eee8]">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3.5 pt-3">
                        <div className="w-14 h-16 rounded-xl overflow-hidden bg-[#eeece6] border border-[#e5e3dc] shrink-0">
                          <img
                            src={item.image || showcaseImages.blackStreetwearOutfit1}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-[#111318] truncate">{item.name}</div>
                          <div className="text-xs text-[#6d7281] mt-0.5">{item.variant}</div>
                          <div className="font-mono font-bold text-xs sm:text-sm text-[#111318] mt-1">${(item.price * item.qty).toFixed(2)}</div>
                        </div>
                        
                        <div className="flex items-center gap-1 bg-[#f0eee8] rounded-lg p-1 border border-[#dedcd4]">
                          <button 
                            onClick={() => updateItemQty(item.id, -1)}
                            className="w-5 h-5 rounded flex items-center justify-center hover:bg-white text-[#111318] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono font-bold text-xs px-1.5">{item.qty}</span>
                          <button 
                            onClick={() => updateItemQty(item.id, 1)}
                            className="w-5 h-5 rounded flex items-center justify-center hover:bg-white text-[#111318] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button 
                          onClick={() => removeCartItem(item.id)}
                          className="text-[#999] hover:text-rose-600 p-1 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}

                    {cartItems.length === 0 && (
                      <div className="text-center py-6 text-xs text-[#777]">
                        Your cart is empty. Browse items to add.
                      </div>
                    )}
                  </div>

                  {/* 1-Click Upsell Cross Sell */}
                  <div className="p-3 rounded-xl bg-[#f8f7f2] border border-[#e4e2da] flex items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-bold text-[#111318]">Cedar Garment Protection Kit</div>
                      <div className="text-[#676c7c] text-xs">Protects organic wool ($18.00)</div>
                    </div>
                    <button 
                      onClick={() => setIsUpsellAdded(!isUpsellAdded)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 transition-all cursor-pointer ${
                        isUpsellAdded ? 'bg-emerald-700 text-white' : 'bg-[#111318] text-white hover:bg-[#232733]'
                      }`}
                    >
                      {isUpsellAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{isUpsellAdded ? 'Added' : 'Add +$18'}</span>
                    </button>
                  </div>

                  {/* Checkout Action */}
                  <div className="pt-2 space-y-2.5">
                    <div className="flex justify-between text-xs sm:text-sm font-bold text-[#111318]">
                      <span>Estimated Subtotal:</span>
                      <span className="font-mono text-base">${itemsSubtotal.toFixed(2)} USD</span>
                    </div>
                    <button 
                      onClick={() => setCartCheckoutState('Standard Checkout')}
                      className="w-full py-3.5 rounded-xl bg-[#111318] text-white font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#232733] min-h-[44px] cursor-pointer shadow-xs"
                    >
                      Proceed to Checkout (${itemsSubtotal.toFixed(2)})
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => setCartCheckoutState('ShopPay 1-Tap')}
                        className="py-2.5 rounded-xl bg-[#5a31f4] text-white font-bold text-xs sm:text-sm hover:bg-[#4924d6] cursor-pointer shadow-2xs"
                      >
                        ShopPay
                      </button>
                      <button 
                        onClick={() => setCartCheckoutState('Apple Pay')}
                        className="py-2.5 rounded-xl bg-black text-white font-bold text-xs sm:text-sm hover:bg-slate-800 cursor-pointer shadow-2xs"
                      >
                        Apple Pay
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: MOBILE UX MOCKUP */}
            {activeTab === 'mobile' && (
              <div className="p-4 sm:p-6 bg-[#faf9f6]">
                <div className="max-w-xs mx-auto bg-white rounded-3xl border-4 border-[#232733] shadow-xl overflow-hidden">
                  <div className="bg-[#111318] text-white text-[10px] py-1.5 px-3 text-center font-mono font-bold">
                    Free worldwide shipping over $150
                  </div>
                  <div className="p-3.5 border-b border-[#eeece6] flex justify-between items-center">
                    <NovaLogo size="sm" subtitleText="MOBILE" />
                    <button onClick={() => setActiveTab('cart')} className="p-1">
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3.5 space-y-3">
                    <div className="relative aspect-[4/4] bg-[#eeece6] rounded-xl overflow-hidden border border-[#dedcd4]">
                      <img
                        src={showcaseImages.blackStreetwearOutfit1}
                        alt="Mobile View Showcase"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-white font-mono text-[9px] font-bold">
                        FAST SWIPER ACTIVE
                      </span>
                    </div>
                    <div className="font-bold text-sm">Merino Minimalist Overshirt</div>
                    <div className="text-sm font-mono font-bold">$185.00</div>
                    
                    {/* Bottom Sheet Trigger */}
                    <div className="p-2.5 rounded-xl bg-[#f3f1eb] text-xs flex justify-between items-center text-[#4a4e5c]">
                      <span>Height: 6'1" • Weight: 185 lbs</span>
                      <span className="text-indigo-700 font-bold">Size M (98%)</span>
                    </div>

                    {/* Bottom Action Bar */}
                    <button 
                      onClick={() => {
                        handlePdpAddToCart();
                        setActiveTab('cart');
                      }}
                      className="w-full py-3 rounded-xl bg-[#111318] text-white text-xs sm:text-sm font-bold min-h-[44px] cursor-pointer shadow-xs"
                    >
                      Add to Bag — $185.00
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Strategic Conversion Decisions */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#faf9f6] border border-[#dedcd4]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#737887] mb-1 font-bold">
                Conversion Focus
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#111318] tracking-tight">
                {currentView.name}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-indigo-700 mt-1 font-mono">
                {currentView.conversionFocus}
              </p>
              <p className="text-xs sm:text-sm text-[#525666] leading-relaxed mt-2.5">
                {currentView.description}
              </p>
            </div>

            {/* UX Decision Cards */}
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#707584] px-1 font-bold">
                Engineered Conversion Levers
              </div>

              {currentView.uxDecisions.map((decision, dIdx) => (
                <div
                  key={dIdx}
                  className="p-4 sm:p-5 rounded-xl bg-white border border-[#dedcd4] shadow-2xs space-y-2 hover:border-[#111318] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm sm:text-base font-bold text-[#111318] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{decision.title}</span>
                    </h4>
                    <span className="text-[10px] sm:text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      CRO Lift
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#525666] leading-relaxed">
                    {decision.description}
                  </p>

                  <div className="pt-2.5 border-t border-[#f0eee8] text-xs font-medium text-[#2d313d] flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span><strong>Measurable Outcome:</strong> {decision.croBenefit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Specs Chart Modal */}
        {isSpecsOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-[#dedcd4] max-w-lg w-full p-6 shadow-2xl space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-[#eeece6]">
                <div className="flex items-center gap-2">
                  <Ruler className="w-5 h-5 text-indigo-700" />
                  <h3 className="font-display font-extrabold text-lg text-[#111318]">Garment Sizing & Dimensions</h3>
                </div>
                <button onClick={() => setIsSpecsOpen(false)} className="text-[#777] hover:text-[#111318]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Unit Toggle */}
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setSpecsUnit('in')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold ${
                    specsUnit === 'in' ? 'bg-[#111318] text-white' : 'bg-[#faf9f6] text-[#555] border border-[#dedcd4]'
                  }`}
                >
                  Inches
                </button>
                <button
                  onClick={() => setSpecsUnit('cm')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold ${
                    specsUnit === 'cm' ? 'bg-[#111318] text-white' : 'bg-[#faf9f6] text-[#555] border border-[#dedcd4]'
                  }`}
                >
                  Centimeters
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono text-left">
                  <thead>
                    <tr className="bg-[#eeece6] text-[#111318] font-bold">
                      <th className="p-2.5 rounded-l-lg">Size</th>
                      <th className="p-2.5">Chest Width</th>
                      <th className="p-2.5">Shoulder</th>
                      <th className="p-2.5">Body Length</th>
                      <th className="p-2.5 rounded-r-lg">Sleeve</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eeece6]">
                    {[
                      { s: 'S', chest: specsUnit === 'in' ? '21.5"' : '54.5 cm', sh: specsUnit === 'in' ? '19.0"' : '48.2 cm', len: specsUnit === 'in' ? '28.0"' : '71.1 cm', sl: specsUnit === 'in' ? '24.5"' : '62.2 cm' },
                      { s: 'M', chest: specsUnit === 'in' ? '22.5"' : '57.1 cm', sh: specsUnit === 'in' ? '19.8"' : '50.3 cm', len: specsUnit === 'in' ? '29.0"' : '73.6 cm', sl: specsUnit === 'in' ? '25.0"' : '63.5 cm' },
                      { s: 'L', chest: specsUnit === 'in' ? '23.5"' : '59.7 cm', sh: specsUnit === 'in' ? '20.5"' : '52.0 cm', len: specsUnit === 'in' ? '30.0"' : '76.2 cm', sl: specsUnit === 'in' ? '25.5"' : '64.8 cm' },
                      { s: 'XL', chest: specsUnit === 'in' ? '24.8"' : '63.0 cm', sh: specsUnit === 'in' ? '21.5"' : '54.6 cm', len: specsUnit === 'in' ? '31.0"' : '78.7 cm', sl: specsUnit === 'in' ? '26.0"' : '66.0 cm' },
                    ].map((row) => (
                      <tr key={row.s} className={selectedSize === row.s ? 'bg-indigo-50/80 font-bold text-indigo-950' : 'text-[#333]'}>
                        <td className="p-2.5">{row.s} {selectedSize === row.s && '★'}</td>
                        <td className="p-2.5">{row.chest}</td>
                        <td className="p-2.5">{row.sh}</td>
                        <td className="p-2.5">{row.len}</td>
                        <td className="p-2.5">{row.sl}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                onClick={() => setIsSpecsOpen(false)}
                className="w-full py-2.5 rounded-xl bg-[#111318] text-white font-bold text-xs sm:text-sm"
              >
                Close Specs
              </button>
            </div>
          </div>
        )}

        {/* Lookbook Capsule Modal */}
        {isLookbookModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-[#181d27] text-white rounded-2xl border border-[#2b3345] max-w-4xl w-full p-6 shadow-2xl space-y-4 animate-in fade-in max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-[#2b3345]">
                <div>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">Capsule 04 Editorial Lookbook</h3>
                  <p className="text-xs text-slate-400 font-mono">Architectural Layering & Minimalist Suiting Framework</p>
                </div>
                <button onClick={() => setIsLookbookModalOpen(false)} className="text-slate-400 hover:text-white p-1 cursor-pointer">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {caseStudyProducts.map((look) => (
                  <div key={look.id} className="rounded-xl overflow-hidden bg-[#272c38] border border-slate-700 flex flex-col justify-between group">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src={look.image}
                        alt={look.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/75 text-amber-300 font-mono text-[9px] font-bold">
                        {look.tag}
                      </span>
                    </div>
                    <div className="p-3 space-y-1">
                      <div className="text-xs font-bold text-white truncate">{look.name}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{look.color}</div>
                      <div className="text-xs font-mono font-bold text-amber-400">${look.price} USD</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setIsLookbookModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-white text-[#111318] font-bold text-xs sm:text-sm hover:bg-slate-200 cursor-pointer shadow-sm"
                >
                  Return to Storefront
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Cart Checkout Simulation Modal */}
        {cartCheckoutState && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-[#dedcd4] max-w-sm w-full p-6 shadow-2xl space-y-4 text-center animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center font-bold">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>

              <div>
                <h3 className="font-display font-extrabold text-xl text-[#111318]">
                  Order Placed Successfully
                </h3>
                <p className="text-xs text-[#616675] mt-1 font-mono">
                  Via {cartCheckoutState} • Total: ${itemsSubtotal.toFixed(2)} USD
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#faf9f6] border border-[#dedcd4] text-xs text-left font-mono space-y-1">
                <div className="text-emerald-700 font-bold">● Shopify Checkout Hook Triggered</div>
                <div className="text-[#555]">Klaviyo Post-Purchase Automation Dispatched in 0.4s</div>
              </div>

              <button
                onClick={() => setCartCheckoutState(null)}
                className="w-full py-2.5 rounded-xl bg-[#111318] text-white font-bold text-xs sm:text-sm"
              >
                Close Demo
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
