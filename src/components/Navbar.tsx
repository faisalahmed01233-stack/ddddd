import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#0B0A09]/92 backdrop-blur-md border-b border-[#26221D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#EDE6DA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded-sm"
        >
          Rookie Perfume
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8B0A2]"
        >
          <a
            href="#collection"
            className="hover:text-[#EDE6DA] transition-colors whitespace-nowrap shrink-0"
          >
            Collection
          </a>
          <a
            href="#scent-finder"
            className="hover:text-[#EDE6DA] transition-colors whitespace-nowrap shrink-0"
          >
            Scent Finder
          </a>
          <a
            href="#discovery-box"
            className="hover:text-[#EDE6DA] transition-colors whitespace-nowrap shrink-0"
          >
            Discovery Box
          </a>
          <a
            href="#track-order"
            className="hover:text-[#EDE6DA] transition-colors whitespace-nowrap shrink-0"
          >
            Track Order
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B0A09] bg-[#C89D54] hover:bg-[#D9B16A] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EDE6DA]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Bag</span>
            <span className="tabular-nums">({bagCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
