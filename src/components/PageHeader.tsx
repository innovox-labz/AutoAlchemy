import {Link} from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHeader({kicker, title, description, breadcrumbs}: PageHeaderProps) {
  return (
    <section className="relative w-full overflow-hidden border-b-2 border-[#FF5A1F] bg-[#0B0C0E] pt-28 pb-14 md:pt-32 md:pb-20">
      {/* Subtle twin racing stripes on right gutter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-5 hidden gap-[5px] xl:flex"
      >
        <span className="h-full w-[3px] bg-[#FF5A1F]" />
        <span className="h-full w-[2px] bg-[#F4F1EA]/85" />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#B0ABA2] uppercase">
              {breadcrumbs.map((crumb, idx) => (
                <li key={`${crumb.label}-${idx}`} className="flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true" className="text-[#FF5A1F]">/</span>}
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="transition-colors hover:text-[#FF5A1F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF5A1F]"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#F4F1EA]">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FF5A1F]" />
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
                {kicker}
              </p>
            </div>
            <h1 className="font-display text-balance text-5xl font-black italic leading-[0.88] tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-6xl lg:text-7xl">
              {title}
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#CFCAC0] lg:col-span-4 lg:justify-self-end md:text-[15px]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
