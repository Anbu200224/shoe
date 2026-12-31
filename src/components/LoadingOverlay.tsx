import { BRAND_NAME } from '../data/product';

interface LoadingOverlayProps {
  progress: number;
  ready: boolean;
}

export function LoadingOverlay({ progress, ready }: LoadingOverlayProps) {
  const percent = Math.round(progress * 100);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B46C8] text-white transition-opacity duration-500 ${
        ready ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-white/90">
        {BRAND_NAME}
      </p>
      <div className="mt-6 h-[2px] w-56 overflow-hidden rounded-full bg-white/20">
        <div
          className="h-full bg-white transition-all duration-150 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-3 text-[11px] font-medium tabular-nums tracking-[0.2em] text-white/70">
        {percent}%
      </p>
    </div>
  );
}
