import {ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {PageHeader} from '../components/PageHeader';
import {StaggeredGallery} from '../components/StaggeredGallery';
import {usePageMeta} from '../hooks/usePageMeta';

export function GalleryPage() {
  usePageMeta(
    'Gallery — Auto Alchemy',
    'Overlapping garage photo showcase of PPF, ceramic, and graphene finishes. All photographs are labelled demo placeholders.',
  );

  return (
    <>
      <PageHeader
        kicker="Bay Floor Archive"
        title="Garage Gallery"
        description="Placeholder photography demonstrating finish lighting, film alignment, and water beading. Click any frame to enlarge."
        breadcrumbs={[
          {label: 'Home', to: '/'},
          {label: 'Gallery'},
        ]}
      />

      <StaggeredGallery />

      <section className="w-full border-t border-[#F4F1EA]/12 bg-[#111214] px-5 py-16 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-black italic text-[#F4F1EA] uppercase sm:text-4xl">
              Want Your Build Protected Here?
            </h2>
            <p className="mt-1 text-sm text-[#B0ABA2]">
              Send your vehicle model and finish preference for a straight WhatsApp quote.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-[50px] items-center gap-3 bg-[#FF5A1F] px-7 py-3 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D]"
          >
            <span>Book a Service</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        </div>
      </section>
    </>
  );
}
