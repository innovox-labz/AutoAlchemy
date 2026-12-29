import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {FaqSection} from '../components/FaqSection';
import {PageHeader} from '../components/PageHeader';
import {ProcessTimeline} from '../components/ProcessTimeline';
import {StudioImage} from '../components/StudioImage';
import {GARAGE_HIGHLIGHTS, STUDIO_MEDIA} from '../data/studio';
import {usePageMeta} from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'About — Auto Alchemy',
    'How Auto Alchemy prepares, protects, and inspects vehicles inside an enclosed detailing bay. Placeholder demo studio details.',
  );

  return (
    <>
      <PageHeader
        kicker="The Shop"
        title="Built For Straight Prep."
        description="No shortcuts, no invented reviews, and no inflated coating promises — just methodical preparation inside a dark concrete bay."
        breadcrumbs={[
          {label: 'Home', to: '/'},
          {label: 'About'},
        ]}
      />

      <section className="w-full bg-[#111214] px-5 py-16 md:px-10 md:py-24 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-balance text-4xl font-black italic leading-[0.92] text-[#F4F1EA] uppercase sm:text-5xl">
              Prep decides how any layer looks and lasts.
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[#CFCAC0]">
              Film and coatings only bond as well as the surface underneath them. That is why every
              booking at Auto Alchemy starts with inspection lighting, proper decontamination, and
              clear communication on scope before any panel is touched.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#CFCAC0]">
              This demo site uses placeholder photography, placeholder pricing, and placeholder
              studio contact info so you can swap in your real garage details, shop photos, and
              service rates before launching.
            </p>

            <div className="mt-8 grid gap-6 border-t border-[#F4F1EA]/15 pt-8 sm:grid-cols-2">
              {GARAGE_HIGHLIGHTS.slice(0, 2).map((item) => (
                <div key={item.index}>
                  <p className="font-display text-2xl font-black italic text-[#FF5A1F] uppercase">
                    {item.index} · {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B0ABA2]">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border-2 border-[#F4F1EA]/18 bg-[#0B0C0E]">
              <StudioImage
                src={STUDIO_MEDIA.galleryRear}
                alt="Classic dark fastback parked inside a concrete garage bay beside a racing-orange floor stripe"
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute bottom-3 left-3 bg-[#111214]/90 px-2.5 py-1 text-[10px] font-bold tracking-[0.1em] text-[#FF5A1F] uppercase">
                Placeholder Photo · Shop Bay
              </span>
            </div>
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <FaqSection />

      <section className="w-full border-t border-[#F4F1EA]/12 bg-[#181A1E] px-5 py-16 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6">
          <h2 className="font-display text-3xl font-black italic text-[#F4F1EA] uppercase sm:text-4xl">
            Ready To Walk Your Paint?
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/services"
              className="inline-flex min-h-[48px] items-center border-2 border-[#F4F1EA]/30 px-6 py-3 text-xs font-bold tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              View Specs
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center gap-3 bg-[#FF5A1F] px-7 py-3 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D]"
            >
              <span>Contact &amp; Book</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
