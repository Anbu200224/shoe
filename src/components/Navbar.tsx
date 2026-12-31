import { ShoppingBag } from 'lucide-react';
import { BRAND_NAME } from '../data/product';
import { useProduct } from '../context/ProductContext';

interface NavbarProps {
  onNavigate: (progress: number) => void;
  activeSection: number;
}

const NAV_ITEMS = [
  { label: 'Overview', progress: 0 },
  { label: 'Customize', progress: 0.35 },
  { label: 'Details', progress: 0.65 },
  { label: 'Shop', progress: 1 },
];

export function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const { cartCount, setIsCartOpen } = useProduct();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-b border-black/10 text-[#111112]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate(0)}
          className="flex items-center gap-2 text-left group focus:outline-none"
        >
          <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-black">
            {BRAND_NAME}
          </span>
          <span className="text-black/30 font-light">—</span>
          <span className="text-xs sm:text-[13px] font-medium tracking-wide text-black/65 group-hover:text-black transition-colors">
            Made By You
          </span>
        </button>

        <nav className="flex items-center gap-4 sm:gap-7">
          <div className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.progress)}
                className={`text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  activeSection === idx
                    ? 'text-black font-semibold'
                    : 'text-black/50 hover:text-black'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open cart (${cartCount} items)`}
            className="relative inline-flex items-center gap-2 rounded-full border border-black/15 bg-black/[0.03] px-3 py-1.5 text-xs font-semibold tracking-wide text-black hover:bg-black hover:text-white transition-colors"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F36F21] px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
