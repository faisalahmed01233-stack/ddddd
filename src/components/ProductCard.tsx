import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { formatBdt, PerfumeProduct, PerfumeVariant } from '../data/products';

interface ProductCardProps {
  product: PerfumeProduct;
  onSelectProduct: (product: PerfumeProduct) => void;
  onQuickAdd: (product: PerfumeProduct, variant: PerfumeVariant) => void;
}

export function ProductCard({ product, onSelectProduct, onQuickAdd }: ProductCardProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];

  return (
    <article className="group flex flex-col bg-[#141210] border border-[#26221D] rounded-lg overflow-hidden transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#C89D54]/50">
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="relative w-full aspect-[4/5] bg-[#0B0A09] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={`${product.house} ${product.name}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1C1915] to-[#0B0A09] text-[#EDE6DA]">
            <span className="text-xs tracking-widest uppercase text-[#C89D54] mb-1">
              {product.house}
            </span>
            <span className="font-display text-2xl font-semibold">{product.name}</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-transparent opacity-80" />

        <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between gap-2 text-xs text-[#E4D9C5]">
          <span className="truncate">{product.topNotes.slice(0, 3).join(' · ')}</span>
          <span className="inline-flex items-center gap-1 text-[#C89D54] font-medium shrink-0 opacity-90 group-hover:opacity-100">
            Notes
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#9C9385]">
            <span className="uppercase tracking-wider truncate">
              {product.house} · {product.family}
            </span>
            <span className="shrink-0 text-[#C89D54] font-medium">{activeVariant.stockLabel}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="mt-1.5 text-left block w-full cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-display text-2xl font-semibold text-[#EDE6DA] group-hover:text-[#D9B16A] transition-colors leading-tight">
              {product.name}
            </h3>
          </button>

          <p className="text-xs text-[#A59C8E] mt-1 line-clamp-1">{product.subtitle}</p>

          <div className="mt-3.5 space-y-1.5">
            {product.accords.slice(0, 2).map((accord) => (
              <div key={accord.label} className="grid grid-cols-[100px_1fr] items-center gap-3">
                <span className="text-[11px] text-[#8F8678] truncate">{accord.label}</span>
                <div className="h-1 bg-[#26221D] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C89D54]/80 rounded-full"
                    style={{ width: `${accord.intensity}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-3.5 border-t border-[#26221D]">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex bg-[#0B0A09] p-0.5 rounded border border-[#26221D]">
              {product.variants.map((variant, idx) => (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    idx === selectedVariantIdx
                      ? 'bg-[#C89D54] text-[#0B0A09] font-semibold'
                      : 'text-[#A59C8E] hover:text-[#EDE6DA]'
                  }`}
                >
                  {variant.volume}
                </button>
              ))}
            </div>

            <div className="text-base font-semibold text-[#EDE6DA] tabular-nums whitespace-nowrap">
              {formatBdt(activeVariant.priceBdt)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="py-2.5 px-3 text-xs font-medium text-[#EDE6DA] bg-[#1C1916] hover:bg-[#27221E] border border-[#2F2A24] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Inspect Notes
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product, activeVariant)}
              className="py-2.5 px-3 text-xs font-semibold text-[#0B0A09] bg-[#EDE6DA] hover:bg-[#D9B16A] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
