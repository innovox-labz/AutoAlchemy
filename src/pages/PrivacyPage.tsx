import {Link} from 'react-router-dom';
import {PageHeader} from '../components/PageHeader';
import {STUDIO_CONTACT} from '../data/studio';
import {usePageMeta} from '../hooks/usePageMeta';

const SECTIONS = [
  {
    title: '01. No Backend Or Stored Form Data',
    body: 'Auto Alchemy is a static frontend demo website with no server database, user accounts, or API keys. When you complete the booking form on the Contact page, your inputs are validated solely in your browser to format a WhatsApp message link.',
  },
  {
    title: '02. Leaving For WhatsApp Or Maps',
    body: 'Clicking "Open in WhatsApp" or "Open Map Link" navigates outside this site to WhatsApp (wa.me) or Google Maps. Those third-party services handle your messages or location under their own privacy policies.',
  },
  {
    title: '03. Session Storage (Intro Only)',
    body: 'The site uses one lightweight browser sessionStorage flag (aa_garage_intro_seen) so the short racing-stripe intro plays only on your first visit to the Home page during a browsing session. No advertising trackers or cross-site cookies are set.',
  },
  {
    title: '04. Security Headers',
    body: 'Deployment security headers (HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, and a strict Content Security Policy) are configured in /public/_headers for Cloudflare Pages.',
  },
  {
    title: '05. Placeholder Contact Details',
    body: `Replace this demo notice and the placeholder contact email (${STUDIO_CONTACT.email}) with your actual business legal details and contact address before accepting real customer inquiries.`,
  },
] as const;

export function PrivacyPage() {
  usePageMeta(
    'Privacy Policy — Auto Alchemy',
    'How this static Auto Alchemy demo site handles form input, browser session storage, external links, and security headers.',
  );

  return (
    <>
      <PageHeader
        kicker="Legal Notice"
        title="Privacy Policy"
        description="Plain-language summary of how this static demo website treats browser data and external links."
        breadcrumbs={[
          {label: 'Home', to: '/'},
          {label: 'Privacy Policy'},
        ]}
      />

      <section className="w-full bg-[#111214] px-5 py-16 md:px-10 md:py-24 lg:px-14">
        <div className="mx-auto max-w-4xl">
          <div className="divide-y divide-[#F4F1EA]/15 border-y-2 border-[#F4F1EA]/25">
            {SECTIONS.map((section) => (
              <div key={section.title} className="py-8">
                <h2 className="font-display text-3xl font-black italic text-[#FF5A1F] uppercase">
                  {section.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#E7E3DA]">{section.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center bg-[#FF5A1F] px-7 py-3 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D]"
            >
              Back To Home
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center border-2 border-[#F4F1EA]/25 px-6 py-3 text-xs font-bold tracking-[0.12em] text-[#F4F1EA] uppercase transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
