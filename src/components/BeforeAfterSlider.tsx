import {useCallback, useRef, useState} from 'react';
import {MoveHorizontal} from 'lucide-react';
import {STUDIO_MEDIA} from '../data/studio';
import {StudioImage} from './StudioImage';

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, ratio)));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updatePosition(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updatePosition(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 4;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((prev) => Math.max(5, prev - step));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((prev) => Math.min(95, prev + step));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(5);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(95);
    }
  };

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="slant-top-left relative w-full bg-[#0B0C0E] pt-24 pb-20 md:pt-28 md:pb-24"
    >
      {/* Left-aligned intro strip */}
      <div className="mx-auto mb-10 max-w-[1440px] px-5 md:px-10 lg:px-14">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FF5A1F]" />
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
                Before &amp; After Drag Test
              </p>
            </div>
            <h2
              id="comparison-heading"
              className="font-display text-balance text-5xl font-black italic leading-[0.9] tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-6xl lg:text-7xl"
            >
              Pull The Bar. Check The Clear Coat.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#B0ABA2] lg:col-span-4 lg:justify-self-end">
            Drag left or right across the full-width hood shot. Illustrative haze simulation using
            placeholder garage photography.
          </p>
        </div>
      </div>

      {/* Full-width edge-to-edge slider with thick handle */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Full-width before and after paint finish slider"
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative aspect-[16/10] w-full touch-none select-none overflow-hidden border-y-2 border-[#FF5A1F] bg-[#111214] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F4F1EA] md:aspect-[21/9]"
      >
        {/* After layer */}
        <StudioImage
          src={STUDIO_MEDIA.beforeAfter}
          alt="Refined glossy muscle car hood reflecting twin straight overhead garage tubes"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Before layer (same image, exact geometry) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{clipPath: `inset(0 ${100 - position}% 0 0)`}}
        >
          <StudioImage
            src={STUDIO_MEDIA.beforeAfter}
            alt="Simulated uncorrected paint showing haze and swirl marks"
            className="h-full w-full object-cover object-center brightness-[0.8] contrast-[0.72] saturate-[0.3] blur-[0.8px]"
          />
          <div aria-hidden="true" className="before-swirl-layer absolute inset-0" />
        </div>

        {/* High-contrast bottom labels */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#111214]/90 via-[#111214]/35 to-transparent px-5 pb-4 pt-14 md:px-10 md:pb-6">
          <span className="bg-[#111214] px-3 py-1 text-xs font-extrabold tracking-[0.12em] text-[#F4F1EA] uppercase">
            Before · Haze Simulation
          </span>
          <span className="bg-[#FF5A1F] px-3 py-1 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase">
            After · Refined Finish
          </span>
        </div>

        {/* Thick vertical racing-orange divider & chunky grab handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[6px] -translate-x-1/2 bg-[#FF5A1F] shadow-[0_0_0_2px_rgba(17,18,20,0.9)]"
          style={{left: `${position}%`}}
        >
          <div
            className={`absolute left-1/2 top-1/2 flex h-20 w-14 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 border-2 border-[#111214] bg-[#FF5A1F] text-[#111214] transition-transform duration-150 ${
              dragging ? 'scale-105' : 'scale-100'
            }`}
          >
            <MoveHorizontal className="h-6 w-6" strokeWidth={2.5} />
            <span className="font-display text-[11px] font-black italic tracking-[0.06em] uppercase tabular-nums">
              {Math.round(position)}%
            </span>
          </div>
        </div>
      </div>

      {/* Quick jump controls */}
      <div className="mx-auto mt-5 flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 text-xs text-[#B0ABA2] md:px-10 lg:px-14">
        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => setPosition(20)}
            className="min-h-[38px] cursor-pointer border-b-2 border-transparent pb-0.5 font-bold tracking-[0.08em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            Show After
          </button>
          <button
            type="button"
            onClick={() => setPosition(50)}
            className="min-h-[38px] cursor-pointer border-b-2 border-transparent pb-0.5 font-bold tracking-[0.08em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            Center 50 / 50
          </button>
          <button
            type="button"
            onClick={() => setPosition(80)}
            className="min-h-[38px] cursor-pointer border-b-2 border-transparent pb-0.5 font-bold tracking-[0.08em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            Show Before
          </button>
        </div>
        <span className="uppercase tracking-[0.08em]">
          Placeholder Photo · Drag or use arrow keys
        </span>
      </div>
    </section>
  );
}
