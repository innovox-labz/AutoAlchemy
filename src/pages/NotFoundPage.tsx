import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {usePageMeta} from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta(
    '404 Page Not Found — Auto Alchemy',
    'The page you requested could not be found. Return to Auto Alchemy home, services, or booking.',
  );

  return (
    <section className="relative flex min-h-[78vh] w-full items-center overflow-hidden bg-[#111214] px-5 pt-28 pb-20 md:px-10 lg:px-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-5 hidden gap-[5px] xl:flex"
      >
        <span className="h-full w-[3px] bg-[#FF5A1F]" />
        <span className="h-full w-[2px] bg-[#F4F1EA]/85" />
      </div>

      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-[4px] w-10 bg-[#FF5A1F]" />
          <p className="text-xs font-extrabold tracking-[0.18em] text-[#FF5A1F] uppercase">
            Wrong Turn · Route Missing
          </p>
        </div>

        <h1 className="font-display text-[7rem] font-black italic leading-[0.82] tracking-[-0.03em] text-[#F4F1EA] uppercase sm:text-[10rem] md:text-[13rem]">
          404
        </h1>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#CFCAC0]">
          That bay door doesn&apos;t exist. Head back to the main floor or jump straight to our
          protection specs.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[52px] items-center gap-3 bg-[#FF5A1F] px-8 py-3.5 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D]"
          >
            <span>Back To Home</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </Link>

          <Link
            to="/services"
            className="inline-flex min-h-[52px] items-center border-2 border-[#F4F1EA]/30 px-7 py-3.5 text-xs font-bold tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            Services
          </Link>

          <Link
            to="/contact"
            className="inline-flex min-h-[52px] items-center border-2 border-[#F4F1EA]/30 px-7 py-3.5 text-xs font-bold tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
