import {Link} from 'react-router-dom';
import {COMPARISON_ROWS} from '../data/studio';

export function ComparisonMatrix() {
  return (
    <section
      id="matrix"
      aria-labelledby="matrix-heading"
      className="slant-both-light relative w-full bg-[#F4F1EA] px-5 py-24 text-[#111214] md:px-10 md:py-32 lg:px-14 lg:py-36"
    >
      {/* Thin dark + orange racing stripe accent inside upper-left corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-5 hidden gap-[5px] xl:flex"
      >
        <span className="h-full w-[3px] bg-[#FF5A1F]" />
        <span className="h-full w-[2px] bg-[#111214]" />
      </div>

      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 grid items-end gap-6 border-b-2 border-[#111214] pb-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#FF5A1F]" />
              <p className="text-xs font-extrabold tracking-[0.18em] text-[#C23B0A] uppercase">
                Side-By-Side Breakdown
              </p>
            </div>
            <h2
              id="matrix-heading"
              className="font-display text-balance text-5xl font-black italic leading-[0.88] tracking-[-0.02em] text-[#111214] uppercase sm:text-6xl lg:text-7xl"
            >
              PPF vs. Ceramic vs. Graphene
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#383631] lg:col-span-4 lg:justify-self-end">
            Honest look at what each layer actually does — no hype ratings or invented warranties.
            Prices shown are placeholders.
          </p>
        </div>

        {/* Desktop / tablet table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-[#111214]">
                <th
                  scope="col"
                  className="w-[24%] py-4 pr-6 text-xs font-extrabold tracking-[0.14em] text-[#383631] uppercase"
                >
                  Category
                </th>
                <th
                  scope="col"
                  className="w-[25%] bg-[#111214] px-5 py-4 font-display text-3xl font-black italic tracking-[0.01em] text-[#FF5A1F] uppercase"
                >
                  01 · PPF
                </th>
                <th
                  scope="col"
                  className="w-[25%] border-l border-[#111214]/15 px-5 py-4 font-display text-3xl font-black italic tracking-[0.01em] text-[#111214] uppercase"
                >
                  02 · Ceramic
                </th>
                <th
                  scope="col"
                  className="w-[26%] border-l border-[#111214]/15 px-5 py-4 font-display text-3xl font-black italic tracking-[0.01em] text-[#111214] uppercase"
                >
                  03 · Graphene
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#111214]/18 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.attribute}>
                  <th
                    scope="row"
                    className="py-4 pr-6 text-xs font-extrabold tracking-[0.08em] text-[#111214] uppercase"
                  >
                    {row.attribute}
                  </th>
                  <td className="bg-[#111214]/[0.05] px-5 py-4 font-semibold text-[#111214] tabular-nums">
                    {row.ppf}
                  </td>
                  <td className="border-l border-[#111214]/12 px-5 py-4 font-medium text-[#2A2926] tabular-nums">
                    {row.ceramic}
                  </td>
                  <td className="border-l border-[#111214]/12 px-5 py-4 font-medium text-[#2A2926] tabular-nums">
                    {row.graphene}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked breakdown */}
        <div className="divide-y-2 divide-[#111214]/20 border-b-2 border-[#111214] md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.attribute} className="space-y-3 py-5">
              <h3 className="text-xs font-extrabold tracking-[0.12em] text-[#C23B0A] uppercase">
                {row.attribute}
              </h3>
              <dl className="space-y-2 text-sm">
                <div className="flex items-baseline justify-between gap-4 bg-[#111214]/[0.06] px-3 py-2">
                  <dt className="font-extrabold text-[#111214] uppercase">PPF</dt>
                  <dd className="text-right font-medium text-[#111214] tabular-nums">{row.ppf}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 px-3 py-1">
                  <dt className="font-bold text-[#383631] uppercase">Ceramic</dt>
                  <dd className="text-right text-[#111214] tabular-nums">{row.ceramic}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 px-3 py-1">
                  <dt className="font-bold text-[#383631] uppercase">Graphene</dt>
                  <dd className="text-right text-[#111214] tabular-nums">{row.graphene}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Practical takeaway */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#111214]/20 pt-8">
          <p className="max-w-2xl text-sm font-medium leading-relaxed text-[#2A2926]">
            Not sure which combo suits your build? Most daily-driven cars pair front-impact{' '}
            <strong className="font-extrabold text-[#111214]">PPF</strong> with{' '}
            <strong className="font-extrabold text-[#111214]">Ceramic or Graphene</strong> over the
            full body.
          </p>

          <Link
            to="/contact"
            className="inline-flex min-h-[48px] shrink-0 items-center bg-[#FF5A1F] px-7 py-3 text-xs font-extrabold tracking-[0.12em] text-[#111214] uppercase transition-colors hover:bg-[#FF703D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111214]"
          >
            Ask On WhatsApp
          </Link>
        </div>
      </div>
    </section>
  );
}
