import {useCallback, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {BeforeAfterSlider} from '../components/BeforeAfterSlider';
import {Hero} from '../components/Hero';
import {IntroCurtain, shouldShowIntro} from '../components/IntroCurtain';
import {ServicePreviews} from '../components/ServicePreviews';
import {GARAGE_HIGHLIGHTS} from '../data/studio';
import {usePageMeta} from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta(
    'Auto Alchemy — Paint Protection & Garage Detailing',
    'Bold muscle-car garage demo website for Auto Alchemy, specializing in paint protection film (PPF), ceramic coatings, and graphene protection.',
  );

  // Intro curtain plays ONLY on the first visit to Home
  const [showIntro, setShowIntro] = useState<boolean>(() => shouldShowIntro());

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && <IntroCurtain onComplete={handleIntroComplete} />}

      <Hero />

      <ServicePreviews />

      {/* Highlights strip */}
      <section
        aria-labelledby="highlights-heading"
        className="w-full border-y border-[#F4F1EA]/12 bg-[#181A1E] px-5 py-16 md:px-10 md:py-20 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#FF5A1F]" />
            <h2
              id="highlights-heading"
              className="text-xs font-extrabold tracking-[0.18em] text-[#FF5A1F] uppercase"
            >
              How We Run The Bay
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {GARAGE_HIGHLIGHTS.map((item) => (
              <div
                key={item.index}
                className="border-t-2 border-[#F4F1EA]/25 pt-5"
              >
                <span className="font-display text-3xl font-black italic text-[#FF5A1F] tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display mt-2 text-2xl font-extrabold italic leading-tight text-[#F4F1EA] uppercase">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFCAC0]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BeforeAfterSlider />

      {/* High-contrast closing CTA band */}
      <section className="w-full bg-[#111214] px-5 py-20 md:px-10 md:py-24 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 border-2 border-[#FF5A1F] bg-[#181A1E] p-8 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-extrabold tracking-[0.18em] text-[#FF5A1F] uppercase">
              Ready To Roll In
            </p>
            <h2 className="font-display text-balance text-4xl font-black italic leading-[0.9] tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-5xl lg:text-6xl">
              Compare Options Or Lock A Quote Today.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            <Link
              to="/contact"
              className="inline-flex min-h-[52px] items-center gap-3 bg-[#FF5A1F] px-8 py-3.5 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F]"
            >
              <span>Book a Service</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>

            <Link
              to="/services"
              className="inline-flex min-h-[52px] items-center gap-2 border-2 border-[#F4F1EA]/30 px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <span>See All Services</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
