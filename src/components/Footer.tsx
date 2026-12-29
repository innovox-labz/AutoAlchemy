import {Link} from 'react-router-dom';
import {FOOTER_EXTRA_LINKS, NAV_LINKS, STUDIO_CONTACT} from '../data/studio';

export function Footer() {
  return (
    <footer className="relative w-full bg-[#111214]">
      {/* Twin racing stripe top cap */}
      <div aria-hidden="true" className="w-full">
        <div className="h-[4px] w-full bg-[#FF5A1F]" />
        <div className="mt-[4px] h-[2px] w-full bg-[#F4F1EA]/85" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="font-display text-4xl font-black italic tracking-[-0.01em] text-[#F4F1EA] uppercase transition-colors hover:text-[#FF5A1F]"
            >
              Auto Alchemy
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#B0ABA2]">
              Paint protection film, ceramic coating, and graphene surface care built for daily
              drivers and weekend muscle.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-xs font-extrabold tracking-[0.14em] text-[#FF5A1F] uppercase">
              Pages
            </p>
            <ul className="space-y-2 text-sm font-medium text-[#F4F1EA]">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-[#FF5A1F]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-4 text-xs font-extrabold tracking-[0.14em] text-[#FF5A1F] uppercase">
              Services &amp; Info
            </p>
            <ul className="space-y-2 text-sm font-medium text-[#CFCAC0]">
              {FOOTER_EXTRA_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-[#FF5A1F]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="mb-4 text-xs font-extrabold tracking-[0.14em] text-[#FF5A1F] uppercase">
              Contact (Placeholder)
            </p>
            <div className="space-y-1.5 text-sm text-[#CFCAC0]">
              <p>{STUDIO_CONTACT.addressLine1}</p>
              <p>{STUDIO_CONTACT.addressLine2}</p>
              <p className="pt-2 font-bold text-[#F4F1EA] tabular-nums">
                {STUDIO_CONTACT.phoneDisplay}
              </p>
              <p>{STUDIO_CONTACT.email}</p>
              <p className="pt-2 text-xs text-[#B0ABA2]">{STUDIO_CONTACT.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EA]/12 pt-6 text-xs text-[#B0ABA2]">
          <span>&copy; {new Date().getFullYear()} Auto Alchemy. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-[#FF5A1F]">
              Privacy Policy
            </Link>
            <span>Demo website — replace placeholder photos, prices, and contacts before launch.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
