import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {FAQ_ITEMS} from '../data/studio';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full border-t-2 border-[#F4F1EA]/12 bg-[#111214] px-5 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#FF5A1F]" />
            <p className="text-xs font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
              Straight Answers
            </p>
          </div>
          <h2
            id="faq-heading"
            className="font-display text-balance text-5xl font-black italic leading-[0.9] tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-6xl"
          >
            Common Garage Questions.
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#B0ABA2]">
            Short, plain answers about protection layers, preparation, and care. Swap with your
            own policies before launch.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[#F4F1EA]/15 border-y-2 border-[#F4F1EA]/25">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                      className="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#FF5A1F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F]"
                    >
                      <span className="font-display text-2xl font-extrabold italic leading-tight text-[#F4F1EA] uppercase sm:text-3xl">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center border ${
                          isOpen
                            ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#111214]'
                            : 'border-[#F4F1EA]/25 text-[#FF5A1F]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={2.5} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={2.5} />
                        )}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-6 pr-8"
                    >
                      <p className="max-w-2xl text-sm leading-relaxed text-[#CFCAC0]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
