import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {STUDIO_MEDIA} from '../data/studio';
import {StudioImage} from './StudioImage';

export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-[#111214] pt-16"
    >
      {/* Two thin signature racing stripes running cleanly along the left gutter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-5 z-30 hidden gap-[5px] xl:flex"
      >
        <span className="h-full w-[3px] bg-[#FF5A1F]" />
        <span className="h-full w-[2px] bg-[#F4F1EA]/85" />
      </div>

      {/* Desktop / tablet precision layered stage: huge AUTO ALCHEMY behind front-angle muscle car */}
      <div className="relative mx-auto hidden w-full max-w-[1920px] sm:block">
        <div className="relative aspect-[16/9] max-h-[88svh] min-h-[520px] w-full overflow-hidden bg-[#0B0C0E]">
          {/* Base garage photo */}
          <StudioImage
            src={STUDIO_MEDIA.heroFront}
            alt="Low straight-on front angle of a matte black widebody muscle car inside a dark concrete garage"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Subtle dark vignette keeping walls crisp & bottom action strip readable */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111214]/55 via-transparent to-[#111214]/92"
          />

          {/* Huge AUTO ALCHEMY wordmark positioned directly behind the car's roofline */}
          <div className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex justify-center px-4 md:top-[16%] lg:top-[15%]">
            <h1 className="font-display select-none whitespace-nowrap text-center text-[clamp(4.8rem,15.2vw,16.5rem)] font-black italic leading-[0.86] tracking-[-0.02em] text-[#F4F1EA] uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]">
              Auto <span className="text-[#FF5A1F]">Alchemy</span>
            </h1>
          </div>

          {/* Pixel-aligned foreground car cutout placed IN FRONT of the bottom edge of the huge text */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
            <StudioImage
              src={STUDIO_MEDIA.heroFront}
              alt=""
              loading="eager"
              decoding="sync"
              style={{
                clipPath:
                  'polygon(39.5% 40.5%, 60.5% 40.5%, 64% 51%, 68.5% 56%, 68.5% 79%, 31.5% 79%, 31.5% 56%, 36% 51%)',
              }}
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Bottom asymmetric garage action bar */}
          <div className="absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-8 pb-10 md:px-12 lg:px-16 lg:pb-12">
            <div className="max-w-lg">
              <p className="mb-2 text-xs font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
                PPF · Ceramic Coating · Graphene
              </p>
              <p className="text-base leading-snug text-[#F4F1EA] md:text-lg">
                Raw bay prep and paint protection built for drivers who actually put miles on the
                clock.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/contact"
                className="inline-flex min-h-[52px] shrink-0 items-center gap-3 whitespace-nowrap bg-[#FF5A1F] px-8 py-3.5 text-sm font-extrabold tracking-[0.09em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F]"
              >
                <span>Book a Service</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>

              <Link
                to="/services"
                className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border-b-2 border-[#F4F1EA]/40 pb-1 text-xs font-bold tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F]"
              >
                Spec Sheets
              </Link>
            </div>
          </div>

          {/* Labelled photo placeholder */}
          <p className="pointer-events-none absolute right-6 top-5 z-30 text-[11px] font-medium tracking-[0.1em] text-[#B0ABA2] uppercase">
            Placeholder Photo · Front Bay Angle
          </p>
        </div>
      </div>

      {/* Dedicated clean mobile layout — zero text/car collision */}
      <div className="relative bg-[#111214] sm:hidden">
        <div className="px-5 pb-4 pt-8">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[3px] w-10 bg-[#FF5A1F]" />
            <span className="h-[3px] w-4 bg-[#F4F1EA]" />
          </div>
          <p className="mb-2 text-[11px] font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
            PPF · Ceramic · Graphene
          </p>
          <p className="font-display text-[4.25rem] font-black italic leading-[0.86] tracking-[-0.02em] text-[#F4F1EA] uppercase">
            Auto
            <br />
            <span className="text-[#FF5A1F]">Alchemy</span>
          </p>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden border-y border-[#F4F1EA]/15 bg-[#0B0C0E]">
          <StudioImage
            src={STUDIO_MEDIA.heroFront}
            alt="Low front-angle matte black widebody muscle car parked on raw asphalt"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
          <span className="absolute right-3 top-2 bg-[#111214]/90 px-2 py-0.5 text-[10px] font-medium tracking-[0.08em] text-[#B0ABA2] uppercase">
            Placeholder Photo
          </span>
        </div>

        <div className="space-y-5 px-5 py-8">
          <p className="text-[15px] leading-relaxed text-[#F4F1EA]/90">
            Raw bay prep and paint protection built for drivers who actually put miles on the
            clock.
          </p>

          <Link
            to="/contact"
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 bg-[#FF5A1F] px-6 py-3.5 text-sm font-extrabold tracking-[0.09em] text-[#111214] uppercase"
          >
            <span>Book a Service</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        </div>
      </div>

      {/* Horizontal twin racing stripe divider anchoring hero bottom */}
      <div aria-hidden="true" className="w-full bg-[#111214] pt-2">
        <div className="h-[4px] w-full bg-[#FF5A1F]" />
        <div className="mt-[4px] h-[2px] w-full bg-[#F4F1EA]/85" />
      </div>
    </section>
  );
}
