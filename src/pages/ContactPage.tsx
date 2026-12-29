import {useEffect, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {ArrowUpRight, Clock, Mail, MapPin, Phone} from 'lucide-react';
import {BookingWhatsApp} from '../components/BookingWhatsApp';
import {PageHeader} from '../components/PageHeader';
import {STUDIO_CONTACT, type ServiceId} from '../data/studio';
import {usePageMeta} from '../hooks/usePageMeta';

type ServiceOption = ServiceId | 'consultation';

const VALID_SERVICES: ServiceOption[] = ['ppf', 'ceramic', 'graphene', 'consultation'];

function parseServiceParam(raw: string | null): ServiceOption {
  if (raw && VALID_SERVICES.includes(raw as ServiceOption)) {
    return raw as ServiceOption;
  }
  return 'ppf';
}

export function ContactPage() {
  usePageMeta(
    'Contact & Booking — Auto Alchemy',
    'Book PPF, ceramic coating, or graphene coating via our validated WhatsApp form. View placeholder studio address, hours, and map link.',
  );

  const [searchParams] = useSearchParams();
  const [selectedService, setSelectedService] = useState<ServiceOption>(() =>
    parseServiceParam(searchParams.get('service')),
  );

  useEffect(() => {
    const param = searchParams.get('service');
    if (param && VALID_SERVICES.includes(param as ServiceOption)) {
      setSelectedService(param as ServiceOption);
    }
  }, [searchParams]);

  return (
    <>
      <PageHeader
        kicker="Direct Booking"
        title="Contact & Bay Schedule"
        description="Use the validated WhatsApp inquiry form below or check placeholder shop address, hours, and directions."
        breadcrumbs={[
          {label: 'Home', to: '/'},
          {label: 'Contact'},
        ]}
      />

      {/* Validated WhatsApp booking form */}
      <BookingWhatsApp
        selectedService={selectedService}
        onServiceChange={setSelectedService}
      />

      {/* Address, Map Link & Hours */}
      <section
        aria-labelledby="location-heading"
        className="w-full border-t border-[#F4F1EA]/12 bg-[#111214] px-5 py-16 md:px-10 md:py-24 lg:px-14"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex items-center gap-3">
            <span className="h-[3px] w-8 bg-[#FF5A1F]" />
            <h2
              id="location-heading"
              className="font-display text-4xl font-black italic text-[#F4F1EA] uppercase sm:text-5xl"
            >
              Location &amp; Shop Hours
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Address & Map Link */}
            <div className="flex flex-col justify-between border-2 border-[#F4F1EA]/15 bg-[#181A1E] p-7">
              <div>
                <div className="mb-4 flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-[#FF5A1F] uppercase">
                  <MapPin className="h-4 w-4" strokeWidth={2.25} />
                  <span>Address (Placeholder)</span>
                </div>
                <p className="text-lg font-semibold text-[#F4F1EA]">
                  {STUDIO_CONTACT.addressLine1}
                </p>
                <p className="text-base text-[#CFCAC0]">{STUDIO_CONTACT.addressLine2}</p>
              </div>

              <a
                href={STUDIO_CONTACT.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[48px] items-center justify-between bg-[#FF5A1F] px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D]"
              >
                <span>Open Map Link</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </a>
            </div>

            {/* Hours */}
            <div className="border-2 border-[#F4F1EA]/15 bg-[#181A1E] p-7">
              <div className="mb-4 flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-[#FF5A1F] uppercase">
                <Clock className="h-4 w-4" strokeWidth={2.25} />
                <span>Bay Hours (Placeholder)</span>
              </div>
              <dl className="divide-y divide-[#F4F1EA]/12 text-sm">
                {STUDIO_CONTACT.hoursList.map((row) => (
                  <div key={row.days} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="font-medium text-[#CFCAC0]">{row.days}</dt>
                    <dd className="text-right font-bold text-[#F4F1EA] tabular-nums">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct Contact */}
            <div className="border-2 border-[#F4F1EA]/15 bg-[#181A1E] p-7">
              <div className="mb-4 flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-[#FF5A1F] uppercase">
                <Phone className="h-4 w-4" strokeWidth={2.25} />
                <span>Direct Contact</span>
              </div>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.12em] text-[#B0ABA2] uppercase">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-1 font-display text-3xl font-extrabold italic text-[#F4F1EA] tabular-nums">
                    {STUDIO_CONTACT.phoneDisplay}
                  </p>
                </div>
                <div className="border-t border-[#F4F1EA]/12 pt-4">
                  <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] text-[#B0ABA2] uppercase">
                    <Mail className="h-3.5 w-3.5 text-[#FF5A1F]" strokeWidth={2} />
                    <span>Email</span>
                  </p>
                  <p className="mt-1 text-[#F4F1EA]">{STUDIO_CONTACT.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
