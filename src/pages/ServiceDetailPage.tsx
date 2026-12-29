import {ArrowLeft, ArrowUpRight, Check, Minus} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageHeader} from '../components/PageHeader';
import {StudioImage} from '../components/StudioImage';
import {SERVICES, type ServiceId} from '../data/studio';
import {usePageMeta} from '../hooks/usePageMeta';

interface ServiceDetailPageProps {
  serviceId: ServiceId;
}

export function ServiceDetailPage({serviceId}: ServiceDetailPageProps) {
  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  usePageMeta(service.metaTitle, service.metaDescription);

  return (
    <>
      <PageHeader
        kicker={`Spec ${service.index} · ${service.code}`}
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          {label: 'Home', to: '/'},
          {label: 'Services', to: '/services'},
          {label: service.shortTitle},
        ]}
      />

      {/* Primary Asymmetric Detail Section */}
      <section className="w-full bg-[#111214] px-5 py-16 md:px-10 md:py-24 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Tall photo */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden border-2 border-[#F4F1EA]/18 bg-[#0B0C0E]">
              <StudioImage
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111214]/90 to-transparent"
              />
              <p className="pointer-events-none absolute bottom-3 left-4 text-[11px] font-semibold tracking-[0.08em] text-[#F4F1EA] uppercase">
                {service.placeholderLabel}
              </p>
            </div>
          </div>

          {/* Overview, Book CTA & Specs */}
          <div className="space-y-10 lg:col-span-7">
            <div>
              <p className="text-base leading-relaxed text-[#E7E3DA] md:text-lg">
                {service.detailIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-y-2 border-[#FF5A1F] bg-[#181A1E] px-6 py-5">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.14em] text-[#B0ABA2] uppercase">
                    Placeholder Starting Price
                  </p>
                  <p className="font-display mt-1 text-4xl font-black italic text-[#F4F1EA] tabular-nums">
                    {service.startingPrice}
                  </p>
                </div>

                <Link
                  to={`/contact?service=${service.id}`}
                  className="inline-flex min-h-[52px] items-center gap-3 bg-[#FF5A1F] px-8 py-3.5 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F]"
                >
                  <span>Book this service</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>

            {/* Technical spec sheet table */}
            <div>
              <h2 className="font-display mb-4 text-3xl font-black italic text-[#F4F1EA] uppercase">
                Spec Sheet
              </h2>
              <dl className="divide-y divide-[#F4F1EA]/15 border-y-2 border-[#F4F1EA]/25 text-sm">
                {service.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-bold tracking-[0.12em] text-[#FF5A1F] uppercase sm:col-span-4">
                      {spec.label}
                    </dt>
                    <dd className="font-medium text-[#F4F1EA] sm:col-span-8">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Included checklist */}
            <div>
              <h2 className="font-display mb-4 text-3xl font-black italic text-[#F4F1EA] uppercase">
                Typical Scope Included
              </h2>
              <ul className="space-y-3 border border-[#F4F1EA]/15 bg-[#181A1E] p-6">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#E7E3DA]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Honest expectations band (Off-white contrast panel) */}
      <section className="slant-both-light w-full bg-[#F4F1EA] px-5 py-20 text-[#111214] md:px-10 md:py-24 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            <div className="border-t-4 border-[#FF5A1F] pt-6">
              <h2 className="font-display text-4xl font-black italic text-[#111214] uppercase">
                What It Does
              </h2>
              <ul className="mt-5 space-y-3 text-sm font-medium text-[#2A2926]">
                {service.whatItDoes.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C23B0A]"
                      strokeWidth={2.75}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t-4 border-[#111214] pt-6">
              <h2 className="font-display text-4xl font-black italic text-[#111214] uppercase">
                What It Doesn&apos;t Do
              </h2>
              <ul className="mt-5 space-y-3 text-sm font-medium text-[#2A2926]">
                {service.whatItDoesNot.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#111214]" strokeWidth={2.75} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-[#111214]/20 pt-6">
            <p className="text-xs font-extrabold tracking-[0.14em] text-[#C23B0A] uppercase">
              Basic Aftercare Note
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#2A2926]">
              {service.careNote}
            </p>
          </div>
        </div>
      </section>

      {/* Other services cross-links */}
      <section className="w-full bg-[#111214] px-5 py-16 md:px-10 md:py-20 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-3xl font-black italic text-[#F4F1EA] uppercase sm:text-4xl">
              Compare Other Specs
            </h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#B0ABA2] uppercase transition-colors hover:text-[#FF5A1F]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              <span>All Services</span>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={other.path}
                className="group flex items-center justify-between gap-6 border-2 border-[#F4F1EA]/15 bg-[#181A1E] p-6 transition-colors hover:border-[#FF5A1F]"
              >
                <div>
                  <span className="font-display text-2xl font-black italic text-[#FF5A1F] tabular-nums">
                    {other.index} · {other.code}
                  </span>
                  <h3 className="font-display mt-1 text-3xl font-black italic text-[#F4F1EA] uppercase group-hover:text-[#FF5A1F]">
                    {other.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#B0ABA2]">{other.summary}</p>
                </div>
                <ArrowUpRight
                  className="h-6 w-6 shrink-0 text-[#FF5A1F]"
                  strokeWidth={2.25}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
