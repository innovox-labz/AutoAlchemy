import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {SERVICES} from '../data/studio';
import {StudioImage} from './StudioImage';

export function StackedServices() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full bg-[#111214] px-5 py-16 md:px-10 md:py-24 lg:px-14 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#F4F1EA]/15 pb-7">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FF5A1F]" />
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
                Service Spec Sheets
              </p>
            </div>
            <h2
              id="services-heading"
              className="font-display text-balance text-4xl font-black italic leading-[0.9] tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-5xl lg:text-6xl"
            >
              Three Bays. Three Protection Specs.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#B0ABA2]">
            Open any spec sheet for full breakdown, or jump straight to booking with that service
            preselected.
          </p>
        </div>

        {/* Three tall numbered spec-sheet panels; stacked on mobile */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col border-2 border-[#F4F1EA]/16 bg-[#181A1E] transition-colors hover:border-[#FF5A1F]/75"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#F4F1EA]/15 bg-[#111214] px-6 py-4">
                <span className="font-display text-5xl font-black italic leading-none text-[#FF5A1F] tabular-nums">
                  {service.index}
                </span>
                <span className="text-xs font-bold tracking-[0.18em] text-[#B0ABA2] uppercase">
                  Spec · {service.code}
                </span>
              </div>

              <Link
                to={service.path}
                className="group relative block aspect-[3/4] w-full overflow-hidden border-b border-[#F4F1EA]/15 bg-[#0B0C0E]"
              >
                <StudioImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111214]/90 to-transparent"
                />
                <p className="pointer-events-none absolute bottom-3 left-4 text-[11px] font-semibold tracking-[0.08em] text-[#F4F1EA]/90 uppercase">
                  {service.placeholderLabel}
                </p>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-4xl font-black italic leading-[0.94] tracking-[-0.01em] text-[#F4F1EA] uppercase">
                    <Link to={service.path} className="transition-colors hover:text-[#FF5A1F]">
                      {service.title}
                    </Link>
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#CFCAC0]">{service.summary}</p>

                  <dl className="mt-6 divide-y divide-[#F4F1EA]/12 border-y border-[#F4F1EA]/12 text-sm">
                    {service.specs.slice(0, 4).map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <dt className="shrink-0 text-[11px] font-bold tracking-[0.1em] text-[#B0ABA2] uppercase">
                          {spec.label}
                        </dt>
                        <dd className="text-right font-medium text-[#F4F1EA]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-7 space-y-3">
                  <div className="flex items-baseline justify-between gap-3 pb-1">
                    <span className="text-[11px] font-bold tracking-[0.12em] text-[#B0ABA2] uppercase">
                      Placeholder Price
                    </span>
                    <span className="font-display text-3xl font-extrabold italic text-[#F4F1EA] tabular-nums">
                      {service.startingPrice}
                    </span>
                  </div>

                  <Link
                    to={`/contact?service=${service.id}`}
                    className="inline-flex min-h-[48px] w-full items-center justify-between bg-[#FF5A1F] px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]"
                  >
                    <span>Book This Service</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                  </Link>

                  <Link
                    to={service.path}
                    className="inline-flex min-h-[44px] w-full items-center justify-between border-2 border-[#F4F1EA]/20 px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F]"
                  >
                    <span>Full Spec Details</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
