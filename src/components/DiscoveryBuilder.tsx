import { useState } from 'react';
import { Check, Plus, RotateCcw } from 'lucide-react';
import {
  DISCOVERY_BUNDLE_PRICE_BDT,
  formatBdt,
  PerfumeProduct,
  PRODUCTS,
} from '../data/products';

interface DiscoveryBuilderProps {
  onAddBundle: (selectedProducts: PerfumeProduct[]) => void;
}

export function DiscoveryBuilder({ onAddBundle }: DiscoveryBuilderProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    PRODUCTS[0].id,
    PRODUCTS[1].id,
    PRODUCTS[2].id,
  ]);

  const selectedProducts = selectedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is PerfumeProduct => Boolean(p));

  const individualTotal = selectedProducts.reduce(
    (sum, p) => sum + p.variants[1].priceBdt,
    0
  );
  const savings = Math.max(0, individualTotal - DISCOVERY_BUNDLE_PRICE_BDT);

  const toggleProduct = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const isComplete = selectedProducts.length === 3;

  return (
    <section id="discovery-box" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="text-xs uppercase tracking-[0.18em] text-[#C89D54] font-medium">
            Custom 3 × 10ml Decant Box
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#EDE6DA]">
            Build Your Dhaka Discovery Box
          </h2>
          <p className="text-sm text-[#A59C8E] leading-relaxed">
            Not ready to commit to a 100ml presentation box? Curate any three 10ml crimp glass
            atomizers (approx. 120 sprays each) for a flat bundle price.
          </p>

          <div className="p-5 bg-[#141210] border border-[#26221D] rounded-lg space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#9C9385]">Selected Atomizers ({selectedProducts.length}/3)</span>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="inline-flex items-center gap-1 text-[#A59C8E] hover:text-[#EDE6DA] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear</span>
              </button>
            </div>

            <div className="space-y-2">
              {[0, 1, 2].map((slotIdx) => {
                const item = selectedProducts[slotIdx];
                return (
                  <div
                    key={slotIdx}
                    className="h-12 px-3.5 rounded border border-[#26221D] bg-[#0B0A09] flex items-center justify-between text-xs"
                  >
                    {item ? (
                      <>
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-7 h-7 rounded-xs object-cover shrink-0"
                          />
                          <span className="font-medium text-[#EDE6DA] truncate">
                            {item.name} (10ml)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleProduct(item.id)}
                          className="text-[#9C9385] hover:text-[#EDE6DA] shrink-0 ml-2 cursor-pointer"
                        >
                          Remove
                        </button>
                      </>
                    ) : (
                      <span className="text-[#6F675B]">
                        Slot 0{slotIdx + 1} — Choose a scent on the right
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#26221D] flex items-end justify-between gap-4">
              <div>
                <div className="text-xs text-[#9C9385]">Bundle Price</div>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="text-xl font-semibold text-[#EDE6DA] tabular-nums">
                    {formatBdt(DISCOVERY_BUNDLE_PRICE_BDT)}
                  </span>
                  {isComplete && savings > 0 && (
                    <span className="text-xs text-[#C89D54] tabular-nums">
                      Save {formatBdt(savings)}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                disabled={!isComplete}
                onClick={() => isComplete && onAddBundle(selectedProducts)}
                className={`px-5 py-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  isComplete
                    ? 'bg-[#C89D54] hover:bg-[#D9B16A] text-[#0B0A09] cursor-pointer'
                    : 'bg-[#231F1B] text-[#6F675B] cursor-not-allowed'
                }`}
              >
                {isComplete ? 'Add 3×10ml Box to Bag' : `Pick ${3 - selectedProducts.length} More`}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {PRODUCTS.map((product) => {
            const isSelected = selectedIds.includes(product.id);
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => toggleProduct(product.id)}
                className={`text-left p-3.5 rounded-lg border transition-colors flex items-center gap-3.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1713] border-[#C89D54]'
                    : 'bg-[#141210] border-[#26221D] hover:border-[#443C33]'
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-20 object-cover rounded bg-[#0B0A09] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-[#9C9385]">
                    {product.family}
                  </div>
                  <div className="font-display text-xl font-semibold text-[#EDE6DA] truncate mt-0.5">
                    {product.name}
                  </div>
                  <div className="text-xs text-[#A59C8E] truncate">{product.subtitle}</div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-[#9C9385] tabular-nums">
                      Single 10ml: {formatBdt(product.variants[1].priceBdt)}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isSelected ? 'text-[#C89D54]' : 'text-[#EDE6DA]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Select
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
