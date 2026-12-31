import { ArrowDown } from 'lucide-react';
import { ACCENTS, COLORWAYS, SIZES, UNIT_PRICE } from '../data/product';
import { useProduct } from '../context/ProductContext';

interface ScrollOverlaysProps {
  progress: number;
}

/**
 * Computes smooth fade-in / hold / fade-out opacity for a normalized scroll beat.
 */
function beatOpacity(
  progress: number,
  enterStart: number,
  enterEnd: number,
  exitStart: number,
  exitEnd: number
): number {
  if (progress <= enterStart || progress >= exitEnd) return 0;
  if (progress < enterEnd) {
    return (progress - enterStart) / (enterEnd - enterStart);
  }
  if (progress > exitStart) {
    return 1 - (progress - exitStart) / (exitEnd - exitStart);
  }
  return 1;
}

export function ScrollOverlays({ progress }: ScrollOverlaysProps) {
  const {
    colorwayId,
    setColorwayId,
    accentId,
    setAccentId,
    size,
    setSize,
    energyReturn,
    setEnergyReturn,
    cushionFirmness,
    setCushionFirmness,
    emblemFinish,
    setEmblemFinish,
    laceTension,
    setLaceTension,
    selectedColorway,
    selectedAccent,
    addToBag,
  } = useProduct();

  // Synchronized 4-beat opacity windows across 0% -> 100% scroll
  const s1 = beatOpacity(progress, -0.05, 0.0, 0.16, 0.24);
  const s2 = beatOpacity(progress, 0.23, 0.29, 0.43, 0.5);
  const s3 = beatOpacity(progress, 0.49, 0.55, 0.69, 0.76);
  const s4 = beatOpacity(progress, 0.75, 0.82, 1.05, 1.1);

  return (
    <div className="fixed inset-0 z-20 pointer-events-none pt-14 overflow-hidden">
      {/* ================================================================
          SECTION 1 (0% – 25% | Cobalt Blue Hero)
      ================================================================ */}
      <section
        aria-hidden={s1 < 0.05}
        style={{
          opacity: s1,
          transform: `translate3d(0, ${(1 - s1) * 18}px, 0)`,
        }}
        className="absolute inset-x-0 top-14 bottom-0 flex flex-col justify-between px-6 sm:px-12 py-8 sm:py-10 transition-transform duration-75"
      >
        {/* Top / Back monumental headline */}
        <div className="mx-auto w-full max-w-[1400px] text-center pt-2 sm:pt-4">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/75">
            Series 01 · Exploded Architecture
          </p>
          <h1 className="font-display font-bold uppercase leading-[0.88] tracking-[-0.04em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.2)] text-[clamp(2.8rem,9.2vw,8.6rem)]">
            BUILT FOR
            <br />
            MOVEMENT
          </h1>
        </div>

        {/* Technical callout badges (desktop & tablet) */}
        <div className="pointer-events-none hidden md:block">
          {/* Upper callout: MATERIAL SPEC */}
          <div className="absolute left-[10%] top-[44%] flex items-center gap-3">
            <div className="rounded-full border border-white/50 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                MATERIAL SPEC
              </span>
            </div>
            <div className="h-px w-16 lg:w-28 bg-white/70" />
            <span className="h-2.5 w-2.5 rounded-full border-2 border-white bg-[#0B46C8] shadow-[0_0_0_4px_rgba(255,255,255,0.22)]" />
          </div>

          {/* Lower-right callout: SPRING FOAM */}
          <div className="absolute right-[9%] bottom-[28%] flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-white bg-[#0B46C8] shadow-[0_0_0_4px_rgba(255,255,255,0.22)]" />
            <div className="h-px w-16 lg:w-28 bg-white/70" />
            <div className="rounded-full border border-white/50 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                SPRING FOAM
              </span>
            </div>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="flex items-center justify-center gap-2 text-white/80">
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em]">
            Scroll to build
          </span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </div>
      </section>

      {/* ================================================================
          SECTION 2 (25% – 50% | Dark Charcoal Customizer)
      ================================================================ */}
      <section
        aria-hidden={s2 < 0.05}
        style={{
          opacity: s2,
          transform: `translate3d(0, ${(1 - s2) * 20}px, 0)`,
        }}
        className={`absolute inset-x-0 top-14 bottom-0 flex flex-col justify-between md:flex-row md:items-center px-6 sm:px-12 py-8 transition-transform duration-75 ${
          s2 > 0.25 ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Left headline */}
        <div className="max-w-md pointer-events-none">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/55">
            02 · Colorway Studio
          </p>
          <h2 className="font-display font-bold uppercase leading-[0.9] tracking-[-0.035em] text-white text-[clamp(2.4rem,5.4vw,5rem)]">
            CHOOSE
            <br />
            YOUR
            <br />
            ENERGY
          </h2>
          <p className="mt-4 max-w-xs text-xs sm:text-sm leading-relaxed text-white/65">
            Dial in your upper tone and midsole response. Every setting carries straight into your custom checkout build.
          </p>
        </div>

        {/* Right interactive swatches & sliders */}
        <div className="w-full max-w-[290px] self-end md:self-center rounded-2xl border border-white/15 bg-black/35 p-5 text-white backdrop-blur-md shadow-2xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
              Colorway
            </span>
            <span className="text-xs font-semibold text-white">
              {selectedColorway.name}
            </span>
          </div>

          <div className="flex items-center gap-3.5 mb-5">
            {COLORWAYS.map((cw) => {
              const active = cw.id === colorwayId;
              return (
                <button
                  key={cw.id}
                  type="button"
                  onClick={() => setColorwayId(cw.id)}
                  aria-label={`Select ${cw.name}`}
                  className={`relative h-9 w-9 rounded-full transition-transform ${
                    active ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#1d1d1f]' : 'opacity-80 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{ backgroundColor: cw.hex }}
                />
              );
            })}
          </div>

          <div className="space-y-4 border-t border-white/10 pt-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="uppercase tracking-[0.16em] text-white/70">Energy Return</span>
                <span className="font-semibold tabular-nums">{energyReturn}%</span>
              </div>
              <input
                type="range"
                min={30}
                max={100}
                value={energyReturn}
                onChange={(e) => setEnergyReturn(Number(e.target.value))}
                className="studio-slider-light"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="uppercase tracking-[0.16em] text-white/70">Cushion Firmness</span>
                <span className="font-semibold tabular-nums">{cushionFirmness}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={100}
                value={cushionFirmness}
                onChange={(e) => setCushionFirmness(Number(e.target.value))}
                className="studio-slider-light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3 (50% – 75% | Tangerine Orange Final Details)
      ================================================================ */}
      <section
        aria-hidden={s3 < 0.05}
        style={{
          opacity: s3,
          transform: `translate3d(0, ${(1 - s3) * 20}px, 0)`,
        }}
        className={`absolute inset-x-0 top-14 bottom-0 flex flex-col justify-between px-6 sm:px-12 py-8 sm:py-10 transition-transform duration-75 ${
          s3 > 0.25 ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Upper-left black headline */}
        <div className="max-w-md pointer-events-none">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-black/65">
            03 · Precision Finish
          </p>
          <h2 className="font-display font-bold uppercase leading-[0.88] tracking-[-0.035em] text-[#0E0E10] text-[clamp(2.4rem,5.4vw,5rem)]">
            THE FINAL
            <br />
            DETAILS
          </h2>
        </div>

        {/* Thin black callout lines */}
        <div className="pointer-events-none hidden lg:block">
          <div className="absolute left-[14%] bottom-[26%] flex items-center gap-2.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/80">
              Air Chamber
            </span>
            <div className="h-px w-20 bg-black/65" />
            <span className="h-2 w-2 rounded-full bg-black" />
          </div>
        </div>

        {/* Right frosted-glass card */}
        <div className="md:absolute md:right-12 md:top-1/2 md:-translate-y-1/2 w-full max-w-[290px] self-end rounded-2xl border border-black/15 bg-white/30 p-5 text-[#0E0E10] backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-black/65">
              Accent Trim
            </span>
            <span className="text-xs font-semibold text-black">
              {selectedAccent.name}
            </span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            {ACCENTS.map((ac) => {
              const active = ac.id === accentId;
              return (
                <button
                  key={ac.id}
                  type="button"
                  onClick={() => setAccentId(ac.id)}
                  aria-label={`Select ${ac.name} accent`}
                  className={`h-7 w-7 rounded-full border border-black/25 transition-transform ${
                    active ? 'scale-115 ring-2 ring-black ring-offset-2 ring-offset-white/50' : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: ac.hex }}
                />
              );
            })}
          </div>

          <div className="space-y-4 border-t border-black/10 pt-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="uppercase tracking-[0.16em] font-medium text-black/75">
                  Emblem Finish
                </span>
                <span className="font-bold tabular-nums">{emblemFinish}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={emblemFinish}
                onChange={(e) => setEmblemFinish(Number(e.target.value))}
                className="studio-slider-dark"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="uppercase tracking-[0.16em] font-medium text-black/75">
                  Lace Tension
                </span>
                <span className="font-bold tabular-nums">{laceTension}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={laceTension}
                onChange={(e) => setLaceTension(Number(e.target.value))}
                className="studio-slider-dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4 (75% – 100% | Off-White Checkout Finale)
      ================================================================ */}
      <section
        aria-hidden={s4 < 0.05}
        style={{
          opacity: s4,
          transform: `translate3d(0, ${(1 - s4) * 16}px, 0)`,
        }}
        className={`absolute inset-x-0 top-14 bottom-0 flex flex-col items-center justify-between px-4 sm:px-8 pt-6 pb-6 sm:pt-8 sm:pb-8 transition-transform duration-75 ${
          s4 > 0.25 ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Top-centered headline */}
        <div className="text-center pointer-events-none">
          <p className="mb-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.32em] text-black/50">
            Ready to Ship · {selectedColorway.name}
          </p>
          <h2 className="font-display font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[#0E0E10] text-[clamp(2.4rem,6vw,5.2rem)]">
            YOURS TO WEAR
          </h2>
        </div>

        {/* Bottom-centered e-commerce checkout bar cleanly below the shoebox */}
        <div className="w-full max-w-2xl rounded-2xl sm:rounded-full border border-black/12 bg-white/90 px-4 py-3 sm:px-6 sm:py-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.1)] backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-5">
            {/* Size selector pills */}
            <div className="flex items-center gap-2">
              <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-black/50">
                Size
              </span>
              {SIZES.map((s) => {
                const active = s === size;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-black text-white shadow-sm'
                        : 'border border-black/15 bg-white text-black/75 hover:border-black/40 hover:text-black'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>

            {/* Price + Add to Bag */}
            <div className="flex items-center gap-4">
              <span className="font-display text-lg font-bold tracking-tight text-black tabular-nums">
                ${UNIT_PRICE.toFixed(2)}
              </span>
              <button
                type="button"
                onClick={addToBag}
                className="rounded-full bg-black px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-[#1f1f22] active:scale-[0.98] transition-all whitespace-nowrap"
              >
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
