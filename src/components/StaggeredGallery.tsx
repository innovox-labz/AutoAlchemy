import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {GALLERY_PHOTOS} from '../data/studio';
import {StudioImage} from './StudioImage';

export function StaggeredGallery() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIdx(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIdx]);

  const activePhoto = activeIdx !== null ? GALLERY_PHOTOS[activeIdx] : null;
  const [p0, p1, p2, p3, p4] = GALLERY_PHOTOS;

  const renderTile = (
    photo: (typeof GALLERY_PHOTOS)[number],
    idx: number,
    aspectClass: string,
    extraClass = '',
  ) => (
    <figure className={`relative ${extraClass}`}>
      <button
        type="button"
        onClick={() => setActiveIdx(idx)}
        className="group block w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F]"
      >
        <div
          className={`relative ${aspectClass} w-full overflow-hidden border-[6px] border-[#111214] bg-[#181A1E] outline outline-1 outline-[#F4F1EA]/20 transition-colors group-hover:outline-[#FF5A1F]`}
        >
          <StudioImage
            src={photo.src}
            alt={photo.alt}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111214]/92 via-[#111214]/40 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-4">
            <span className="font-display text-2xl font-black italic leading-none text-[#F4F1EA] uppercase">
              {photo.caption}
            </span>
            <span className="bg-[#111214] px-2.5 py-1 text-[10px] font-bold tracking-[0.1em] text-[#FF5A1F] uppercase">
              {photo.label}
            </span>
          </div>
        </div>
      </button>
    </figure>
  );

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="slant-top-right relative w-full bg-[#0B0C0E] px-5 pt-24 pb-24 md:px-10 md:pt-32 md:pb-32 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 grid items-end gap-6 border-b border-[#F4F1EA]/15 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-8 bg-[#FF5A1F]" />
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF5A1F] uppercase">
                Garage Floor Shots
              </p>
            </div>
            <h2
              id="gallery-heading"
              className="font-display text-balance text-5xl font-black italic leading-[0.9] tracking-[-0.02em] text-[#F4F1EA] uppercase sm:text-6xl lg:text-7xl"
            >
              Raw Work. Overlapping Frames.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#B0ABA2] lg:col-span-4 lg:justify-self-end">
            All frames are labelled placeholder photos. Click any shot to view full size.
          </p>
        </div>

        {/* Desktop large overlapping photo collage (NOT equal boxes) */}
        <div className="hidden lg:block">
          {/* Cluster 1: huge wide rear bay shot overlapped on bottom-right by tall hood scoop macro */}
          <div className="relative grid grid-cols-12 items-start">
            <div className="relative z-10 col-span-9">
              {renderTile(p0, 0, 'aspect-[16/10]')}
            </div>
            <div className="relative z-20 col-span-5 -ml-24 mt-32">
              {renderTile(p2, 2, 'aspect-[3/4]')}
            </div>
          </div>

          {/* Cluster 2: wide forged wheel overlapped by front stance & PPF install */}
          <div className="relative -mt-36 grid grid-cols-12 items-start">
            <div className="relative z-20 col-span-5">
              {renderTile(p3, 3, 'aspect-[4/5]')}
            </div>
            <div className="relative z-10 col-span-8 -ml-16 mt-24">
              {renderTile(p1, 1, 'aspect-[16/9]')}
            </div>
          </div>

          {/* Cluster 3: dramatic horizontal anchor overlapped by shop install */}
          <div className="relative -mt-12 grid grid-cols-12 items-end">
            <div className="col-span-2" />
            <div className="relative z-20 col-span-6">
              {renderTile(p4, 4, 'aspect-[4/3]')}
            </div>
            <div className="relative z-10 col-span-4 -ml-10 pb-8">
              <div className="border-t-4 border-[#FF5A1F] bg-[#181A1E] p-7">
                <p className="font-display text-4xl font-black italic leading-[0.94] text-[#F4F1EA] uppercase">
                  Every Panel Checked Under Hard Light.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#B0ABA2]">
                  Swap these placeholder shots with real customer builds before going live.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / tablet asymmetric stack */}
        <div className="space-y-8 lg:hidden">
          {GALLERY_PHOTOS.map((photo, idx) =>
            renderTile(
              photo,
              idx,
              idx === 0 || idx === 1 ? 'aspect-[16/10]' : 'aspect-[4/5]',
              idx % 2 === 1 ? 'sm:ml-10' : 'sm:mr-10',
            ),
          )}
        </div>
      </div>

      {/* Solid (no-glass) accessible lightbox */}
      {activePhoto && activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setActiveIdx(null)}
          className="animate-quick-fade fixed inset-0 z-50 flex flex-col justify-between bg-[#111214] p-4 sm:p-8"
        >
          <div
            className="flex items-center justify-between gap-4 border-b-2 border-[#FF5A1F] pb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-display text-xl font-black italic text-[#FF5A1F] uppercase tabular-nums">
              Shot 0{activeIdx + 1} / 0{GALLERY_PHOTOS.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close photo preview"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#F4F1EA]/30 text-[#F4F1EA] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <X className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>

          <div
            className="mx-auto flex max-h-[72vh] w-full max-w-6xl flex-1 items-center justify-center py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <StudioImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[70vh] w-auto max-w-full border-2 border-[#F4F1EA]/20 object-contain"
            />
          </div>

          <div
            className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#F4F1EA]/15 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-display text-2xl font-black italic text-[#F4F1EA] uppercase">
                {activePhoto.caption}
              </p>
              <p className="text-xs font-bold tracking-[0.1em] text-[#FF5A1F] uppercase">
                {activePhoto.label}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveIdx((activeIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                }
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2} />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setActiveIdx((activeIdx + 1) % GALLERY_PHOTOS.length)}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
