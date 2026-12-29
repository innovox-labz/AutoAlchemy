import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {SERVICES} from '../data/studio';
import {StudioImage} from './StudioImage';

export function ServicePreviews() {
  return (
    <section
      aria-labelledby="previews-heading"
      className="relative w-full bg-[#111214] px-5 py-20 md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[#F4F1EA]/15 pb-7">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FF5A1F]" />
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
                Three Bays
              </p>
            </div>
            <h2
              id="previews-heading"
              className="font-display text-balance text-5xl font-black italic leading-[0.9] tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-6xl"
            >
              Protection Lineup
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[#FF5A1F] pb-1 text-xs font-extrabold tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:text-[#FF5A1F]"
          >
            <span>Compare All Services</span>
            <ArrowUpRight className="h-4 w-4 text-[#FF5A1F]" strokeWidth={2.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.id}
              to={service.path}
              className="group flex flex-col border-2 border-[#F4F1EA]/15 bg-[#181A1E] transition-colors hover:border-[#FF5A1F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]"
            >
              <div className="flex items-baseline justify-between border-b border-[#F4F1EA]/12 bg-[#111214] px-5 py-3">
                <span className="font-display text-4xl font-black italic leading-none text-[#FF5A1F] tabular-nums">
                  {service.index}
                </span>
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#B0ABA2] uppercase">
                  {service.code}
                </span>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#F4F1EA]/12 bg-[#0B0C0E]">
                <StudioImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-2.5 left-3 bg-[#111214]/90 px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#F4F1EA]/90 uppercase">
                  {service.placeholderLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-3xl font-black italic leading-none text-[#F4F1EA] uppercase transition-colors group-hover:text-[#FF5A1F]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CFCAC0]">{service.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F4F1EA]/12 pt-4 text-xs font-extrabold tracking-[0.12em] uppercase">
                  <span className="text-[#F4F1EA] tabular-nums">{service.startingPrice}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#FF5A1F]">
                    <span>View Spec</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
