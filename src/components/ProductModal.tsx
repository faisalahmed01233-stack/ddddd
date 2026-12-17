import { useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { formatBdt, PerfumeProduct, PerfumeVariant } from '../data/products';

interface ProductModalProps {
  product: PerfumeProduct | null;
  onClose: () => void;
  onAddToBag: (product: PerfumeProduct, variant: PerfumeVariant, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleAdd = () => {
    onAddToBag(product, activeVariant, quantity);
    setQuantity(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#141210] text-[#EDE6DA] rounded-lg border border-[#2C2620] overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-md bg-[#0B0A09]/85 text-[#EDE6DA] border border-[#2C2620] hover:bg-[#C89D54] hover:text-[#0B0A09] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          <div className="relative bg-[#0B0A09] min-h-[300px] sm:min-h-[440px]">
            {!imgError ? (
              <img
                src={product.image}
                alt={`${product.house} ${product.name}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#1C1A17] to-[#0B0A09] text-[#EDE6DA]">
                <span className="text-xs tracking-widest uppercase text-[#C89D54] mb-2">
                  {product.house}
                </span>
                <span className="font-display text-3xl font-semibold">{product.name}</span>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9385]">
                <span>{product.house}</span>
                <span aria-hidden="true">·</span>
                <span>{product.concentration}</span>
                <span aria-hidden="true">·</span>
                <span>{product.gender}</span>
              </div>

              <h2
                id="product-modal-title"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#EDE6DA] mt-2 leading-tight"
              >
                {product.name}
              </h2>
              <p className="text-sm font-medium text-[#C89D54] mt-1">{product.subtitle}</p>

              <p className="text-sm text-[#B8B0A2] leading-relaxed mt-4">{product.summary}</p>

              <div className="mt-5 pt-4 border-t border-[#26221D] space-y-2.5 text-xs">
                <div className="grid grid-cols-[72px_1fr] gap-2 items-baseline">
                  <span className="font-semibold text-[#9C9385] uppercase tracking-wider">Top</span>
                  <span className="text-[#EDE6DA]">{product.topNotes.join(' · ')}</span>
                </div>
                <div className="grid grid-cols-[72px_1fr] gap-2 items-baseline">
                  <span className="font-semibold text-[#9C9385] uppercase tracking-wider">
                    Heart
                  </span>
                  <span className="text-[#EDE6DA]">{product.heartNotes.join(' · ')}</span>
                </div>
                <div className="grid grid-cols-[72px_1fr] gap-2 items-baseline">
                  <span className="font-semibold text-[#9C9385] uppercase tracking-wider">
                    Base
                  </span>
                  <span className="text-[#EDE6DA]">{product.baseNotes.join(' · ')}</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#26221D] grid grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="text-[#8F8678]">Longevity</div>
                  <div className="font-semibold text-[#EDE6DA] mt-0.5 tabular-nums">
                    {product.longevityHours}
                  </div>
                </div>
                <div>
                  <div className="text-[#8F8678]">Projection</div>
                  <div className="font-semibold text-[#EDE6DA] mt-0.5">{product.projection}</div>
                </div>
                <div>
                  <div className="text-[#8F8678]">Best For</div>
                  <div className="font-semibold text-[#EDE6DA] mt-0.5">{product.season}</div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#26221D] space-y-4">
              <div>
                <div className="text-xs font-medium text-[#9C9385] mb-2">Select Format</div>
                <div className="grid grid-cols-2 gap-2.5">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`text-left px-3.5 py-2.5 rounded-md border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#C89D54] text-[#0B0A09] border-[#C89D54]'
                            : 'bg-[#0B0A09] text-[#EDE6DA] border-[#2C2620] hover:border-[#C89D54]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold">{variant.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#0B0A09]" />}
                        </div>
                        <div
                          className={`text-sm font-semibold mt-1 tabular-nums ${
                            isSelected ? 'text-[#0B0A09]' : 'text-[#C89D54]'
                          }`}
                        >
                          {formatBdt(variant.priceBdt)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#2C2620] bg-[#0B0A09] rounded-md">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-11 flex items-center justify-center text-[#EDE6DA] hover:bg-[#1E1B18] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-11 flex items-center justify-center text-[#EDE6DA] hover:bg-[#1E1B18] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 h-11 px-5 bg-[#EDE6DA] hover:bg-[#C89D54] text-[#0B0A09] text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Add to Bag · {formatBdt(activeVariant.priceBdt * quantity)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
