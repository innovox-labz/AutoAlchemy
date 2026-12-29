import {useState} from 'react';
import {PROCESS_GEARS} from '../data/studio';

export function ProcessTimeline() {
  const [activeGearIndex, setActiveGearIndex] = useState(0);
  const current = PROCESS_GEARS[activeGearIndex] ?? PROCESS_GEARS[0];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative w-full bg-[#111214] px-5 py-20 md:px-10 md:py-28 lg:px-14 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 grid items-end gap-6 border-b border-[#F4F1EA]/15 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FF5A1F]" />
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
                Four-Gear Bay Workflow
              </p>
            </div>
            <h2
              id="process-heading"
              className="font-display text-balance text-5xl font-black italic leading-[0.9] tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-6xl lg:text-7xl"
            >
              Shift 1 — 2 — 3 — 4.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#B0ABA2] lg:col-span-4 lg:justify-self-end">
            Select any gear on the gate to inspect what happens from bay roll-in to pickup.
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Desktop manual H-pattern 1-2-3-4 gear gate */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="relative mx-auto w-full max-w-[520px] border-2 border-[#F4F1EA]/20 bg-[#181A1E] p-10">
              {/* Gate corner bolts aesthetic */}
              <div className="mb-6 flex items-center justify-between text-[11px] font-bold tracking-[0.16em] text-[#B0ABA2] uppercase">
                <span>4-Speed Studio Pattern</span>
                <span className="text-[#FF5A1F]">Active: Gear {current.gear}</span>
              </div>

              <div className="relative h-[300px] w-full">
                {/* Vertical left slot (1-2) */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-[48px] left-[24%] top-[48px] w-[6px] -translate-x-1/2 bg-[#F4F1EA]/20"
                />
                {/* Vertical right slot (3-4) */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-[48px] left-[76%] top-[48px] w-[6px] -translate-x-1/2 bg-[#F4F1EA]/20"
                />
                {/* Neutral crossbar linking left & right gates */}
                <div
                  aria-hidden="true"
                  className="absolute left-[24%] right-[24%] top-1/2 h-[6px] -translate-y-1/2 bg-[#F4F1EA]/20"
                />

                {/* Active orange indicator bar inside neutral track */}
                <div
                  aria-hidden="true"
                  className={`absolute top-1/2 h-[6px] -translate-y-1/2 bg-[#FF5A1F] transition-all duration-200 ${
                    activeGearIndex < 2
                      ? 'left-[24%] right-[50%]'
                      : 'left-[50%] right-[24%]'
                  }`}
                />

                {/* Neutral label */}
                <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#181A1E] px-2 text-[10px] font-extrabold tracking-[0.16em] text-[#B0ABA2] uppercase">
                  Bay Gate
                </span>

                {/* Gear buttons positioned in H-pattern: 1 (TL), 2 (BL), 3 (TR), 4 (BR) */}
                {[
                  {idx: 0, pos: 'left-[24%] top-[4px] -translate-x-1/2'},
                  {idx: 1, pos: 'left-[24%] bottom-[4px] -translate-x-1/2'},
                  {idx: 2, pos: 'left-[76%] top-[4px] -translate-x-1/2'},
                  {idx: 3, pos: 'left-[76%] bottom-[4px] -translate-x-1/2'},
                ].map(({idx, pos}) => {
                  const item = PROCESS_GEARS[idx];
                  const isActive = idx === activeGearIndex;

                  return (
                    <button
                      key={item.gear}
                      type="button"
                      onClick={() => setActiveGearIndex(idx)}
                      aria-pressed={isActive}
                      className={`absolute ${pos} flex h-20 w-20 cursor-pointer flex-col items-center justify-center border-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F] ${
                        isActive
                          ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#111214]'
                          : 'border-[#F4F1EA]/30 bg-[#111214] text-[#F4F1EA] hover:border-[#FF5A1F] hover:text-[#FF5A1F]'
                      }`}
                    >
                      <span className="font-display text-4xl font-black italic leading-none tabular-nums">
                        {item.gear}
                      </span>
                      <span className="mt-1 text-[10px] font-extrabold tracking-[0.1em] uppercase">
                        {item.label.split('·')[1]?.trim()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active step readout + full 1-2-3-4 track list */}
          <div className="space-y-4 lg:col-span-6">
            {PROCESS_GEARS.map((item, idx) => {
              const isActive = idx === activeGearIndex;
              return (
                <button
                  key={item.gear}
                  type="button"
                  onClick={() => setActiveGearIndex(idx)}
                  aria-pressed={isActive}
                  className={`flex w-full cursor-pointer items-start gap-5 border-2 p-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F] sm:p-6 ${
                    isActive
                      ? 'border-[#FF5A1F] bg-[#181A1E]'
                      : 'border-[#F4F1EA]/12 bg-[#111214] hover:border-[#F4F1EA]/35'
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center font-display text-3xl font-black italic leading-none tabular-nums ${
                      isActive
                        ? 'bg-[#FF5A1F] text-[#111214]'
                        : 'border border-[#F4F1EA]/25 text-[#F4F1EA]'
                    }`}
                  >
                    {item.gear}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-3xl font-black italic leading-none text-[#F4F1EA] uppercase">
                        {item.title}
                      </h3>
                      <span className="text-[11px] font-bold tracking-[0.1em] text-[#FF5A1F] uppercase">
                        {item.shortNote}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#CFCAC0]">{item.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
