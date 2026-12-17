import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { formatBdt, PerfumeProduct, PerfumeVariant, PRODUCTS } from '../data/products';

interface ScentFinderProps {
  onSelectProduct: (product: PerfumeProduct) => void;
  onAddToBag: (product: PerfumeProduct, variant: PerfumeVariant) => void;
}

type OccasionChoice = 'daily' | 'evening' | 'festive';
type VibeChoice = 'coffee-sweet' | 'floral-vanilla' | 'fresh-woody';
type FormatChoice = 'full' | 'decant';

export function ScentFinder({ onSelectProduct, onAddToBag }: ScentFinderProps) {
  const [occasion, setOccasion] = useState<OccasionChoice>('evening');
  const [vibe, setVibe] = useState<VibeChoice>('coffee-sweet');
  const [format, setFormat] = useState<FormatChoice>('full');

  const recommendation = useMemo(() => {
    const scored = PRODUCTS.map((product) => {
      let score = 0;
      if (product.vibe === vibe) score += 3;
      if (product.occasions.includes(occasion)) score += 2;
      return { product, score };
    }).sort((a, b) => b.score - a.score);

    const primary = scored[0].product;
    const secondary = scored[1].product;
    const primaryVariant = format === 'full' ? primary.variants[0] : primary.variants[1];
    return { primary, secondary, primaryVariant };
  }, [occasion, vibe, format]);

  return (
    <section
      id="scent-finder"
      className="border-t border-b border-[#26221D] bg-[#110F0D] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-[#C89D54] font-medium">
                Personal Consultation
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#EDE6DA] mt-2">
                Find Your Signature Scent
              </h2>
              <p className="text-sm text-[#A59C8E] mt-2 max-w-lg leading-relaxed">
                Select when you plan to wear it and the accord profile you gravitate toward—we
                will match the right Lattafa composition for Bangladesh climate.
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <div>
                <div className="text-xs font-medium text-[#B8B0A2] mb-2">
                  01. Primary Occasion
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'daily', label: 'Daily & Office' },
                      { id: 'evening', label: 'Evening & Date' },
                      { id: 'festive', label: 'Festive & Wedding' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setOccasion(item.id)}
                      className={`py-2.5 px-3 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                        occasion === item.id
                          ? 'bg-[#C89D54] text-[#0B0A09] border-[#C89D54] font-semibold'
                          : 'bg-[#181512] text-[#D8D0C2] border-[#2A2520] hover:border-[#C89D54]/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-[#B8B0A2] mb-2">02. Scent Character</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'coffee-sweet', label: 'Spiced Coffee & Oud' },
                      { id: 'floral-vanilla', label: 'Creamy Vanilla & Floral' },
                      { id: 'fresh-woody', label: 'Crisp Citrus & Woods' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setVibe(item.id)}
                      className={`py-2.5 px-3 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                        vibe === item.id
                          ? 'bg-[#C89D54] text-[#0B0A09] border-[#C89D54] font-semibold'
                          : 'bg-[#181512] text-[#D8D0C2] border-[#2A2520] hover:border-[#C89D54]/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-[#B8B0A2] mb-2">
                  03. Preferred Bottle Size
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormat('full')}
                    className={`py-2.5 px-3 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      format === 'full'
                        ? 'bg-[#EDE6DA] text-[#0B0A09] border-[#EDE6DA] font-semibold'
                        : 'bg-[#181512] text-[#D8D0C2] border-[#2A2520] hover:border-[#C89D54]/50'
                    }`}
                  >
                    100ml Full Presentation
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormat('decant')}
                    className={`py-2.5 px-3 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      format === 'decant'
                        ? 'bg-[#EDE6DA] text-[#0B0A09] border-[#EDE6DA] font-semibold'
                        : 'bg-[#181512] text-[#D8D0C2] border-[#2A2520] hover:border-[#C89D54]/50'
                    }`}
                  >
                    10ml Trial Decant
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#161411] border border-[#2C2620] rounded-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5 bg-[#0B0A09] min-h-[260px]">
                <img
                  src={recommendation.primary.image}
                  alt={recommendation.primary.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-5">
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#C89D54] font-medium">
                    Recommended Match · {recommendation.primary.longevityHours}
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-[#EDE6DA] mt-1">
                    {recommendation.primary.name}
                  </h3>
                  <p className="text-xs text-[#A59C8E] mt-2 leading-relaxed">
                    {recommendation.primary.editorialQuote}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-[#26221D] text-xs space-y-1">
                    <div className="text-[#9C9385]">
                      Key Notes:{' '}
                      <span className="text-[#EDE6DA]">
                        {[
                          recommendation.primary.topNotes[0],
                          recommendation.primary.heartNotes[0],
                          recommendation.primary.baseNotes[0],
                        ].join(' · ')}
                      </span>
                    </div>
                    <div className="text-[#9C9385]">
                      Runner-up:{' '}
                      <button
                        type="button"
                        onClick={() => onSelectProduct(recommendation.secondary)}
                        className="text-[#C89D54] hover:underline cursor-pointer"
                      >
                        {recommendation.secondary.name}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#9C9385]">
                      {recommendation.primaryVariant.label}
                    </span>
                    <span className="text-lg font-semibold text-[#EDE6DA] tabular-nums">
                      {formatBdt(recommendation.primaryVariant.priceBdt)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onAddToBag(recommendation.primary, recommendation.primaryVariant)
                      }
                      className="flex-1 py-2.5 px-4 bg-[#C89D54] hover:bg-[#D9B16A] text-[#0B0A09] text-xs font-semibold rounded-md transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <span>Add Match to Bag</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(recommendation.primary)}
                      className="py-2.5 px-3.5 border border-[#2F2A24] text-[#EDE6DA] hover:bg-[#221E1A] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
