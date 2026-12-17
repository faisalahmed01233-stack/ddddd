import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, PackageCheck, Search, ShieldCheck, Truck } from 'lucide-react';
import {
  BRAND_LOGO_PATH,
  CartItem,
  DISCOVERY_BUNDLE_PRICE_BDT,
  formatBdt,
  FREE_DELIVERY_THRESHOLD_BDT,
  PerfumeProduct,
  PerfumeVariant,
  PlacedOrder,
  PRODUCTS,
  ScentFamily,
} from './data/products';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { ScentFinder } from './components/ScentFinder';
import { DiscoveryBuilder } from './components/DiscoveryBuilder';

const BAG_STORAGE_KEY = 'rookie_perfume_bag_v1';
const ORDERS_STORAGE_KEY = 'rookie_perfume_orders_v1';

type FamilyFilter = 'All' | ScentFamily;
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const HERO_SPOTLIGHTS = [PRODUCTS[1], PRODUCTS[0], PRODUCTS[2]];

export default function App() {
  const [bag, setBag] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<PlacedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as PlacedOrder[]) : [];
    } catch {
      return [];
    }
  });

  const [heroIdx, setHeroIdx] = useState(0);
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<PerfumeProduct | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  const [trackInput, setTrackInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<PlacedOrder | null>(null);
  const [trackNotFound, setTrackNotFound] = useState(false);

  const [heroImgError, setHeroImgError] = useState(false);
  const [logoImgError, setLogoImgError] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!addedFeedback) return;
    const timer = window.setTimeout(() => setAddedFeedback(null), 2800);
    return () => window.clearTimeout(timer);
  }, [addedFeedback]);

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesFamily = familyFilter === 'All' || product.family === familyFilter;
      if (!matchesFamily) return false;
      if (!q) return true;
      const haystack = [
        product.name,
        product.house,
        product.subtitle,
        product.family,
        ...product.topNotes,
        ...product.heartNotes,
        ...product.baseNotes,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sortOption === 'price-asc') {
      return [...list].sort((a, b) => a.variants[0].priceBdt - b.variants[0].priceBdt);
    }
    if (sortOption === 'price-desc') {
      return [...list].sort((a, b) => b.variants[0].priceBdt - a.variants[0].priceBdt);
    }
    return list;
  }, [familyFilter, searchQuery, sortOption]);

  const addToBag = (product: PerfumeProduct, variant: PerfumeVariant, quantity = 1) => {
    setBag((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.variantId === variant.id
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.variantId === variant.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          name: product.name,
          house: product.house,
          variantLabel: variant.label,
          volume: variant.volume,
          priceBdt: variant.priceBdt,
          image: product.image,
          quantity,
        },
      ];
    });
    setAddedFeedback(`${product.name} (${variant.volume}) added to bag`);
  };

  const addDiscoveryBundle = (selectedProducts: PerfumeProduct[]) => {
    const bundleKey = selectedProducts.map((p) => p.id).join('+');
    const summaryLabel = selectedProducts.map((p) => p.name.replace(' (Pride of Lattafa)', '')).join(', ');
    setBag((prev) => {
      const existing = prev.find(
        (item) => item.productId === 'discovery-bundle' && item.variantId === bundleKey
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === 'discovery-bundle' && item.variantId === bundleKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: 'discovery-bundle',
          variantId: bundleKey,
          name: `Discovery Box: ${summaryLabel}`,
          house: 'Rookie Curated',
          variantLabel: '3 × 10ml Glass Atomizers',
          volume: '30 ml Set',
          priceBdt: DISCOVERY_BUNDLE_PRICE_BDT,
          image: selectedProducts[0].image,
          quantity: 1,
        },
      ];
    });
    setAddedFeedback('Custom 3×10ml Discovery Box added to bag');
  };

  const updateQty = (productId: string, variantId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId: string, variantId: string) => {
    setBag((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const handleOrderPlaced = (order: PlacedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setBag([]);
    setTrackedOrder(order);
    setTrackInput(order.orderNumber);
    setTrackNotFound(false);
  };

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = trackInput.trim().toUpperCase();
    if (!cleaned) return;
    const match = orders.find((o) => o.orderNumber.toUpperCase() === cleaned);
    if (match) {
      setTrackedOrder(match);
      setTrackNotFound(false);
    } else {
      setTrackedOrder(null);
      setTrackNotFound(true);
    }
  };

  const heroSpotlight = HERO_SPOTLIGHTS[heroIdx] ?? HERO_SPOTLIGHTS[0];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#0B0A09] text-[#EDE6DA]">
      <Navbar bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} />

      {addedFeedback && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 bg-[#181512] text-[#EDE6DA] border border-[#C89D54]/50 rounded-md shadow-2xl text-xs sm:text-sm"
        >
          <Check className="w-4 h-4 text-[#C89D54] shrink-0" />
          <span>{addedFeedback}</span>
          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            className="text-[#C89D54] font-semibold underline underline-offset-2 ml-1 cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}

      <main className="flex-1">
        {/* Section 1: Editorial Hero with Interactive Bottle Spotlight */}
        <section className="relative border-b border-[#26221D] bg-[radial-gradient(ellipse_at_top_right,_rgba(200,157,84,0.12),_transparent_55%)]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-1">
                <div className="flex items-center gap-4">
                  {!logoImgError ? (
                    <img
                      src={BRAND_LOGO_PATH}
                      alt="Rookie Perfume Emblem"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoImgError(true)}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-[#C89D54]/50 shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full border border-[#C89D54]/50 flex items-center justify-center font-display text-xl text-[#C89D54]">
                      RP
                    </div>
                  )}
                  <div className="text-xs sm:text-sm">
                    <div className="font-semibold text-[#EDE6DA] tracking-wide">
                      Rookie Perfume · Dhaka
                    </div>
                    <div className="text-[#C89D54] mt-0.5 italic font-display text-base">
                      Fragrance That Always Speaks
                    </div>
                  </div>
                </div>

                <div>
                  <h1
                    className="font-display font-semibold tracking-tight text-[#EDE6DA] leading-[1.03] max-w-2xl"
                    style={{
                      fontSize: 'clamp(2.5rem, 4.5vw, 4.15rem)',
                      textWrap: 'balance',
                    }}
                  >
                    Middle Eastern Luxury Scents, Curated for Dhaka
                  </h1>

                  <p className="mt-5 text-base sm:text-lg text-[#B8B0A2] leading-relaxed max-w-xl">
                    Factory-sealed 100ml UAE editions and fresh 10ml glass decants—delivered in 24
                    hours inside Dhaka and across all 64 districts with Cash on Delivery.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#collection"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C89D54] hover:bg-[#D9B16A] text-[#0B0A09] text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#discovery-box"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#161411] hover:bg-[#221E1A] text-[#EDE6DA] border border-[#2F2A24] text-sm font-medium rounded-md transition-colors whitespace-nowrap"
                    >
                      Build 3×10ml Discovery Box
                    </a>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#26221D] grid grid-cols-3 gap-6 text-xs sm:text-sm">
                  <div>
                    <div className="text-[#8F8678]">Authenticity</div>
                    <div className="font-semibold text-[#EDE6DA] mt-1">100% Sealed UAE</div>
                  </div>
                  <div>
                    <div className="text-[#8F8678]">Dhaka Express</div>
                    <div className="font-semibold text-[#EDE6DA] mt-1 tabular-nums">
                      24 Hours · ৳ 70
                    </div>
                  </div>
                  <div>
                    <div className="text-[#8F8678]">Trial Decants</div>
                    <div className="font-semibold text-[#EDE6DA] mt-1 tabular-nums">
                      From ৳ 480 / 10ml
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(heroSpotlight)}
                  className="group relative flex-1 min-h-[380px] lg:min-h-[450px] rounded-lg overflow-hidden border border-[#2C2620] bg-[#141210] text-left block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
                >
                  {!heroImgError ? (
                    <img
                      key={heroSpotlight.id}
                      src={heroSpotlight.image}
                      alt={`${heroSpotlight.house} ${heroSpotlight.name}`}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#231F1B] to-[#0B0A09]" />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/35 to-transparent" />

                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <div className="text-xs text-[#C89D54] font-medium tracking-wider uppercase">
                      Atelier Spotlight · {heroSpotlight.longevityHours}
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-3xl font-semibold text-[#EDE6DA]">
                        {heroSpotlight.name}
                      </h2>
                      <span className="text-base font-semibold text-[#EDE6DA] tabular-nums shrink-0">
                        {formatBdt(heroSpotlight.variants[0].priceBdt)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#D6CFC3] mt-1.5 line-clamp-2">
                      {heroSpotlight.editorialQuote}
                    </p>
                  </div>
                </button>

                <div className="grid grid-cols-3 gap-2">
                  {HERO_SPOTLIGHTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setHeroIdx(idx);
                        setHeroImgError(false);
                      }}
                      className={`px-3 py-2 rounded-md border text-left transition-colors cursor-pointer ${
                        idx === heroIdx
                          ? 'bg-[#1C1814] border-[#C89D54] text-[#EDE6DA]'
                          : 'bg-[#12100E] border-[#26221D] text-[#8F8678] hover:text-[#EDE6DA]'
                      }`}
                    >
                      <div className="text-[11px] truncate font-medium">{item.name}</div>
                      <div className="text-[11px] text-[#C89D54] tabular-nums mt-0.5">
                        {formatBdt(item.variants[0].priceBdt)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Signature Collection Grid */}
        <section id="collection" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#26221D]">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-[#C89D54] font-medium">
                The Vault
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#EDE6DA] mt-1.5">
                Signature Collection
              </h2>
              <p className="text-sm text-[#9C9385] mt-1.5 max-w-xl">
                Switch between 100ml presentation boxes and 10ml travel decants directly on any
                bottle, or open its olfactory pyramid.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#8F8678] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search coffee, vanilla, apple..."
                  aria-label="Search perfumes or notes"
                  className="w-full sm:w-60 h-10 pl-9 pr-3 bg-[#141210] border border-[#2C2620] rounded-md text-xs text-[#EDE6DA] placeholder:text-[#6F675B] focus:outline-none focus:border-[#C89D54]"
                />
              </div>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                aria-label="Sort fragrances"
                className="h-10 px-3 bg-[#141210] border border-[#2C2620] rounded-md text-xs font-medium text-[#EDE6DA] focus:outline-none focus:border-[#C89D54]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter by scent family"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#141210] border border-[#26221D] rounded-lg"
            >
              {(['All', 'Warm & Spiced', 'Floral & Vanilla', 'Fresh Aromatic'] as const).map(
                (tab) => {
                  const active = familyFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFamilyFilter(tab)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#C89D54] text-[#0B0A09] font-semibold'
                          : 'text-[#A59C8E] hover:text-[#EDE6DA]'
                      }`}
                    >
                      {tab === 'All' ? 'All Scents' : tab}
                    </button>
                  );
                }
              )}
            </div>

            <div className="text-xs text-[#8F8678] tabular-nums">
              Showing {filteredProducts.length} of {PRODUCTS.length} fragrances
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-10 py-14 text-center bg-[#141210] border border-[#26221D] rounded-lg">
              <p className="font-display text-2xl font-semibold text-[#EDE6DA]">
                No matching fragrances
              </p>
              <p className="text-sm text-[#9C9385] mt-1">
                Try clearing your search or switching scent families.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFamilyFilter('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-[#C89D54] text-[#0B0A09] text-xs font-semibold rounded-md cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={setSelectedProduct}
                  onQuickAdd={(p, v) => addToBag(p, v, 1)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Interactive Scent Finder */}
        <ScentFinder
          onSelectProduct={setSelectedProduct}
          onAddToBag={(p, v) => addToBag(p, v, 1)}
        />

        {/* Section 4: Custom 3x10ml Discovery Box Builder */}
        <DiscoveryBuilder onAddBundle={addDiscoveryBundle} />

        {/* Section 5: Authenticity, Bangladesh Delivery & Live Order Tracker */}
        <section
          id="delivery"
          className="border-t border-[#26221D] bg-[#110F0D] py-16 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#EDE6DA]">
                  Authenticity & Decant Craft
                </h2>
                <p className="text-sm text-[#A59C8E] leading-relaxed mt-3 max-w-lg">
                  Every Rookie Perfume bottle arrives factory-cellophane sealed with verifiable
                  Lattafa batch codes. Decants are syringe-drawn to order into thick-walled glass
                  atomizers.
                </p>

                <div className="mt-7 divide-y divide-[#26221D] border-t border-b border-[#26221D]">
                  <div className="py-4 flex items-start gap-3.5">
                    <ShieldCheck className="w-5 h-5 text-[#C89D54] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-[#EDE6DA]">
                        Verifiable Batch Codes & Hologram Seals
                      </div>
                      <p className="text-xs text-[#8F8678] mt-0.5">
                        Inspect the outer seal and embossed box hologram before paying the rider.
                      </p>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3.5">
                    <PackageCheck className="w-5 h-5 text-[#C89D54] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-[#EDE6DA]">
                        Zero-Dilution Glass Atomizers
                      </div>
                      <p className="text-xs text-[#8F8678] mt-0.5">
                        Pure juice transferred directly from sealed bottles with protective PTFE tape.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-display text-3xl font-semibold text-[#EDE6DA]">
                  Nationwide Bangladesh Dispatch
                </h2>
                <p className="text-sm text-[#A59C8E] leading-relaxed mt-3 max-w-lg">
                  Fast dispatch from Dhaka with Cash on Delivery, bKash, and Nagad. Orders inside
                  Dhaka Metro above{' '}
                  <span className="font-semibold text-[#EDE6DA] tabular-nums">
                    {formatBdt(FREE_DELIVERY_THRESHOLD_BDT)}
                  </span>{' '}
                  ship free.
                </p>

                <div className="mt-7 divide-y divide-[#26221D] border-t border-b border-[#26221D] text-sm">
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Truck className="w-4 h-4 text-[#C89D54] shrink-0" />
                      <span className="font-medium text-[#EDE6DA]">Inside Dhaka Metro</span>
                    </div>
                    <span className="text-xs text-[#9C9385] tabular-nums">
                      24 Hours · ৳ 70
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Truck className="w-4 h-4 text-[#C89D54] shrink-0" />
                      <span className="font-medium text-[#EDE6DA]">
                        Dhaka Suburbs (Savar, Gazipur, Narayanganj)
                      </span>
                    </div>
                    <span className="text-xs text-[#9C9385] tabular-nums">
                      24–48 Hours · ৳ 100
                    </span>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Truck className="w-4 h-4 text-[#C89D54] shrink-0" />
                      <span className="font-medium text-[#EDE6DA]">
                        All 64 Districts (Steadfast / Pathao)
                      </span>
                    </div>
                    <span className="text-xs text-[#9C9385] tabular-nums">
                      48–72 Hours · ৳ 130
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              id="track-order"
              className="pt-10 border-t border-[#26221D] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#EDE6DA]">
                  Track Your Order
                </h3>
                <p className="text-xs sm:text-sm text-[#9C9385] mt-1">
                  Enter the Rookie Perfume order number generated at checkout to verify dispatch
                  status.
                </p>
              </div>

              <form onSubmit={handleTrackSubmit} className="flex items-center gap-2.5 w-full lg:w-auto">
                <input
                  type="text"
                  value={trackInput}
                  onChange={(e) => setTrackInput(e.target.value)}
                  placeholder="e.g. RP-2026-4819"
                  aria-label="Order reference number"
                  className="flex-1 lg:w-64 h-11 px-3.5 bg-[#0B0A09] border border-[#2C2620] rounded-md text-sm text-[#EDE6DA] placeholder:text-[#6F675B] uppercase focus:outline-none focus:border-[#C89D54]"
                />
                <button
                  type="submit"
                  className="h-11 px-5 bg-[#C89D54] hover:bg-[#D9B16A] text-[#0B0A09] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Check Status
                </button>
              </form>
            </div>

            {trackNotFound && (
              <div className="p-4 bg-[#181512] border border-[#2C2620] rounded-md text-xs text-[#A59C8E]">
                No order found for <strong className="text-[#EDE6DA]">{trackInput}</strong> on this
                device. Complete checkout in the Bag drawer to generate a live order receipt.
              </div>
            )}

            {trackedOrder && (
              <div className="p-5 bg-[#161411] border border-[#C89D54]/40 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#C89D54] uppercase tracking-wider">
                    {trackedOrder.status}
                  </div>
                  <div className="text-base font-semibold text-[#EDE6DA] mt-1">
                    {trackedOrder.orderNumber} · {trackedOrder.customerName}
                  </div>
                  <div className="text-xs text-[#9C9385] mt-0.5">
                    {trackedOrder.zoneLabel} · {trackedOrder.paymentMethod}
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-xs text-[#9C9385]">{trackedOrder.createdAt}</div>
                  <div className="text-base font-semibold text-[#EDE6DA] tabular-nums mt-0.5">
                    {formatBdt(trackedOrder.totalBdt)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-[#0B0A09] text-[#9C9385] border-t border-[#26221D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            {!logoImgError && (
              <img
                src={BRAND_LOGO_PATH}
                alt="Rookie Perfume"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-[#C89D54]/40"
              />
            )}
            <div>
              <div className="font-display text-xl font-semibold text-[#EDE6DA]">
                Rookie Perfume
              </div>
              <div className="text-xs text-[#8F8678] mt-0.5">
                Dhaka, Bangladesh · Fragrance That Always Speaks
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#B8B0A2]">
            <a href="#collection" className="hover:text-[#EDE6DA] transition-colors">
              Collection
            </a>
            <a href="#scent-finder" className="hover:text-[#EDE6DA] transition-colors">
              Scent Finder
            </a>
            <a href="#discovery-box" className="hover:text-[#EDE6DA] transition-colors">
              Discovery Box
            </a>
            <a href="#delivery" className="hover:text-[#EDE6DA] transition-colors">
              Delivery
            </a>
            <span className="text-[#6F675B]">© {new Date().getFullYear()} Rookie Perfume</span>
          </div>
        </div>
      </footer>

      <ProductModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={addToBag}
      />

      <CartDrawer
        isOpen={isBagOpen}
        items={bag}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        onOrderPlaced={handleOrderPlaced}
      />
    </div>
  );
}
