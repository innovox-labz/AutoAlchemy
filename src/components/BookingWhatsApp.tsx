import {useEffect, useState} from 'react';
import {AlertCircle, ArrowUpRight, Check, Copy} from 'lucide-react';
import {STUDIO_CONTACT, type ServiceItem} from '../data/studio';

type ServiceOption = ServiceItem['id'] | 'consultation';

interface BookingWhatsAppProps {
  selectedService: ServiceOption;
  onServiceChange: (service: ServiceOption) => void;
}

interface FormValues {
  name: string;
  phone: string;
  vehicle: string;
  service: ServiceOption;
  preferredDate: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const SERVICE_LABELS: Record<ServiceOption, string> = {
  ppf: 'Paint Protection Film (PPF)',
  ceramic: 'Ceramic Coating',
  graphene: 'Graphene Coating',
  consultation: 'General Consultation / Not Sure',
};

function sanitizeText(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = sanitizeText(values.name, 80);
  const phone = values.phone.trim();
  const vehicle = sanitizeText(values.vehicle, 100);
  const phoneDigits = phone.replace(/\D/g, '');

  if (!name || name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!phone) {
    errors.phone = 'Please enter a phone or WhatsApp number.';
  } else if (!/^[+\d()\-\s]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number containing 7 to 15 digits.';
  }

  if (!vehicle || vehicle.length < 3) {
    errors.vehicle = 'Please enter your vehicle make, model, and year.';
  }

  if (!Object.prototype.hasOwnProperty.call(SERVICE_LABELS, values.service)) {
    errors.service = 'Please select a service option.';
  }

  if (values.preferredDate) {
    const today = getTodayIso();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.preferredDate) || values.preferredDate < today) {
      errors.preferredDate = 'Choose today or a future date.';
    }
  }

  if (values.notes.length > 500) {
    errors.notes = 'Notes must be 500 characters or fewer.';
  }

  return errors;
}

export function BookingWhatsApp({selectedService, onServiceChange}: BookingWhatsAppProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    vehicle: '',
    service: selectedService,
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValues((prev) => ({...prev, service: selectedService}));
  }, [selectedService]);

  const handleFieldChange = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({...prev, [key]: value}));
    if (key === 'service') {
      onServiceChange(value as ServiceOption);
    }
    if (errors[key]) {
      setErrors((prev) => ({...prev, [key]: undefined}));
    }
    if (preparedMessage) {
      setPreparedMessage(null);
      setCopied(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedMessage(null);
      return;
    }

    const cleanName = sanitizeText(values.name, 80);
    const cleanPhone = sanitizeText(values.phone, 24);
    const cleanVehicle = sanitizeText(values.vehicle, 100);
    const cleanDate = values.preferredDate ? sanitizeText(values.preferredDate, 10) : 'Flexible';
    const cleanNotes = sanitizeText(values.notes, 500);

    const lines = [
      'Hello Auto Alchemy, I would like to request a quote:',
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Vehicle: ${cleanVehicle}`,
      `Service: ${SERVICE_LABELS[values.service]}`,
      `Preferred Date: ${cleanDate}`,
    ];

    if (cleanNotes) {
      lines.push(`Notes: ${cleanNotes}`);
    }

    setErrors({});
    setPreparedMessage(lines.join('\n'));
    setCopied(false);
  };

  const whatsappUrl = preparedMessage
    ? `https://wa.me/${STUDIO_CONTACT.whatsappDigits.replace(/\D/g, '')}?text=${encodeURIComponent(preparedMessage)}`
    : '#';

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full border-2 bg-[#111214] px-4 py-3 text-sm text-[#F4F1EA] placeholder-[#7A766F] transition-colors focus:border-[#FF5A1F] focus:outline-none ${
      hasError ? 'border-red-400' : 'border-[#F4F1EA]/20 hover:border-[#F4F1EA]/40'
    }`;

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="relative w-full bg-[#181A1E] px-5 py-16 md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left column */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FF5A1F]" />
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
                Book Bay Time
              </p>
            </div>
            <h2
              id="booking-heading"
              className="font-display text-balance text-5xl font-black italic leading-[0.88] tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-6xl lg:text-7xl"
            >
              Lock Your Quote On WhatsApp.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#CFCAC0]">
              Validated right inside your browser — zero server storage. Fill out your car details
              and send the formatted message straight to WhatsApp.
            </p>
          </div>

          <div className="space-y-4 border-t-2 border-[#FF5A1F] pt-6 text-sm">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#B0ABA2] uppercase">
                Placeholder WhatsApp Line
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold italic text-[#F4F1EA] tabular-nums">
                {STUDIO_CONTACT.phoneDisplay}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#B0ABA2] uppercase">
                Shop Address
              </p>
              <p className="mt-1 text-[#F4F1EA]">
                {STUDIO_CONTACT.addressLine1}, {STUDIO_CONTACT.addressLine2}
              </p>
            </div>
            <p className="text-xs text-[#B0ABA2]">
              Demo note: swap the placeholder WhatsApp digits in studio settings before launch.
            </p>
          </div>
        </div>

        {/* Form column */}
        <div className="border-2 border-[#F4F1EA]/20 bg-[#111214] p-6 sm:p-8 md:p-10 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-2 block text-[11px] font-extrabold tracking-[0.14em] text-[#F4F1EA] uppercase"
                >
                  Full Name *
                </label>
                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="Alex Morgan"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  className={inputBaseClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <p
                    id="booking-name-error"
                    className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="mb-2 block text-[11px] font-extrabold tracking-[0.14em] text-[#F4F1EA] uppercase"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={24}
                  value={values.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  placeholder="+1 555 010 2030"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  className={`${inputBaseClass(Boolean(errors.phone))} tabular-nums`}
                />
                {errors.phone && (
                  <p
                    id="booking-phone-error"
                    className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-vehicle"
                  className="mb-2 block text-[11px] font-extrabold tracking-[0.14em] text-[#F4F1EA] uppercase"
                >
                  Vehicle (Make, Model &amp; Year) *
                </label>
                <input
                  id="booking-vehicle"
                  name="vehicle"
                  type="text"
                  maxLength={100}
                  value={values.vehicle}
                  onChange={(e) => handleFieldChange('vehicle', e.target.value)}
                  placeholder="2023 Widebody Coupe"
                  aria-invalid={Boolean(errors.vehicle)}
                  aria-describedby={errors.vehicle ? 'booking-vehicle-error' : undefined}
                  className={inputBaseClass(Boolean(errors.vehicle))}
                />
                {errors.vehicle && (
                  <p
                    id="booking-vehicle-error"
                    className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                    <span>{errors.vehicle}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-service"
                  className="mb-2 block text-[11px] font-extrabold tracking-[0.14em] text-[#F4F1EA] uppercase"
                >
                  Service *
                </label>
                <select
                  id="booking-service"
                  name="service"
                  value={values.service}
                  onChange={(e) => handleFieldChange('service', e.target.value as ServiceOption)}
                  aria-invalid={Boolean(errors.service)}
                  className={`${inputBaseClass(Boolean(errors.service))} cursor-pointer`}
                >
                  <option value="ppf">Paint Protection Film (PPF)</option>
                  <option value="ceramic">Ceramic Coating</option>
                  <option value="graphene">Graphene Coating</option>
                  <option value="consultation">General Consultation / Not Sure</option>
                </select>
                {errors.service && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="sm:max-w-xs">
              <label
                htmlFor="booking-date"
                className="mb-2 block text-[11px] font-bold tracking-[0.14em] text-[#B0ABA2] uppercase"
              >
                Preferred Date (Optional)
              </label>
              <input
                id="booking-date"
                name="preferredDate"
                type="date"
                min={getTodayIso()}
                value={values.preferredDate}
                onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={errors.preferredDate ? 'booking-date-error' : undefined}
                className={`${inputBaseClass(Boolean(errors.preferredDate))} tabular-nums`}
              />
              {errors.preferredDate && (
                <p
                  id="booking-date-error"
                  className="mt-2 flex items-center gap-1.5 text-xs text-red-300"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                  <span>{errors.preferredDate}</span>
                </p>
              )}
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-4">
                <label
                  htmlFor="booking-notes"
                  className="block text-[11px] font-bold tracking-[0.14em] text-[#B0ABA2] uppercase"
                >
                  Notes (Optional)
                </label>
                <span className="text-xs text-[#B0ABA2] tabular-nums">
                  {values.notes.length} / 500
                </span>
              </div>
              <textarea
                id="booking-notes"
                name="notes"
                rows={3}
                maxLength={500}
                value={values.notes}
                onChange={(e) => handleFieldChange('notes', e.target.value)}
                placeholder="Gloss or matte finish preference, paint condition, or questions."
                aria-invalid={Boolean(errors.notes)}
                className={`${inputBaseClass(Boolean(errors.notes))} resize-none`}
              />
              {errors.notes && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                  <span>{errors.notes}</span>
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-3 bg-[#FF5A1F] px-8 py-3.5 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F] sm:w-auto"
              >
                <span>Prepare WhatsApp Message</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>
          </form>

          {preparedMessage && (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 border-t-2 border-[#FF5A1F] pt-6"
            >
              <div className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-[#FF5A1F] uppercase">
                <Check className="h-4 w-4" strokeWidth={2.5} />
                <span>Message Ready for WhatsApp</span>
              </div>

              <pre className="whitespace-pre-wrap border border-[#F4F1EA]/20 bg-[#181A1E] p-4 font-sans text-sm leading-relaxed text-[#F4F1EA]">
                {preparedMessage}
              </pre>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-3 bg-[#FF5A1F] px-7 py-3 text-xs font-extrabold tracking-[0.1em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D]"
                >
                  <span>Open in WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 border-2 border-[#F4F1EA]/25 px-6 py-3 text-xs font-bold tracking-[0.1em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#FF5A1F]" strokeWidth={2.5} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={2} />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
