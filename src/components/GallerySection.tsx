import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, PawPrint, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/petPontoCao';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  const activePhoto =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section id="galeria" className="py-20 sm:py-24 lg:py-28 bg-[#F9F8F4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[0.8125rem] font-medium text-[#4C6B57] mb-3">
                Galeria
              </p>
              <h2 className="font-display text-balance text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#243B2E]">
                Carinho visível em cada detalhe
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#64736A]">
              Clique em uma fotografia para ampliar. Imagens ilustrativas representando
              os cuidados, pets e produtos do nosso universo pet.
            </p>
          </div>
        </Reveal>

        {/* Mosaico moderno assimétrico */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[270px_270px] lg:gap-6">
          {/* Foto 1 — Hero pós-banho (destaque grande) */}
          <Reveal className="lg:col-span-6 lg:row-span-1">
            <button
              type="button"
              onClick={() => setSelectedIndex(0)}
              className="group relative block h-64 w-full overflow-hidden rounded-[1.75rem] bg-[#E2E9E0] text-left sm:h-72 lg:h-full"
              aria-label={`Ampliar foto: ${GALLERY_PHOTOS[0].alt}`}
            >
              <SafeImage
                src={GALLERY_PHOTOS[0].src}
                alt={GALLERY_PHOTOS[0].alt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2D23]/75 via-[#1B2D23]/25 to-transparent p-5 opacity-95 transition-opacity duration-200 group-hover:opacity-100">
                <p className="text-xs font-medium text-[#E5ECE3]">
                  {GALLERY_PHOTOS[0].category}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#F9F8F4]">
                  {GALLERY_PHOTOS[0].caption}
                </p>
              </div>
            </button>
          </Reveal>

          {/* Foto 2 — Profissional escovando (vertical alta) */}
          <Reveal delayMs={60} className="lg:col-span-3 lg:row-span-2">
            <button
              type="button"
              onClick={() => setSelectedIndex(1)}
              className="group relative block h-80 w-full overflow-hidden rounded-[1.75rem] bg-[#E2E9E0] text-left lg:h-full"
              aria-label={`Ampliar foto: ${GALLERY_PHOTOS[1].alt}`}
            >
              <SafeImage
                src={GALLERY_PHOTOS[1].src}
                alt={GALLERY_PHOTOS[1].alt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2D23]/75 via-[#1B2D23]/25 to-transparent p-5">
                <p className="text-xs font-medium text-[#E5ECE3]">
                  {GALLERY_PHOTOS[1].category}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#F9F8F4]">
                  {GALLERY_PHOTOS[1].caption}
                </p>
              </div>
            </button>
          </Reveal>

          {/* Foto 3 — Gatinho (vertical alta) */}
          <Reveal delayMs={100} className="lg:col-span-3 lg:row-span-2">
            <button
              type="button"
              onClick={() => setSelectedIndex(2)}
              className="group relative block h-80 w-full overflow-hidden rounded-[1.75rem] bg-[#E2E9E0] text-left lg:h-full"
              aria-label={`Ampliar foto: ${GALLERY_PHOTOS[2].alt}`}
            >
              <SafeImage
                src={GALLERY_PHOTOS[2].src}
                alt={GALLERY_PHOTOS[2].alt}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2D23]/75 via-[#1B2D23]/25 to-transparent p-5">
                <p className="text-xs font-medium text-[#E5ECE3]">
                  {GALLERY_PHOTOS[2].category}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#F9F8F4]">
                  {GALLERY_PHOTOS[2].caption}
                </p>
              </div>
            </button>
          </Reveal>

          {/* Segunda linha esquerda: 3 fotos menores em grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:col-span-2 lg:col-span-6 lg:gap-6">
            {GALLERY_PHOTOS.slice(3).map((photo, offset) => {
              const photoIndex = offset + 3;
              return (
                <Reveal key={photo.id} delayMs={80 + offset * 50} className="h-full">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(photoIndex)}
                    className="group relative block h-56 w-full overflow-hidden rounded-[1.75rem] bg-[#E2E9E0] text-left lg:h-full"
                    aria-label={`Ampliar foto: ${photo.alt}`}
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B2D23]/75 via-[#1B2D23]/20 to-transparent p-4">
                      <p className="text-xs font-medium text-[#F9F8F4]">
                        {photo.category}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Nota de transparência discreta */}
        <p className="mt-6 flex items-center gap-2 text-xs text-[#64736A]">
          <PawPrint className="w-3.5 h-3.5 shrink-0 text-[#4C6B57]" aria-hidden="true" />
          <span>
            Nota: as fotografias exibidas nesta galeria são ilustrativas e não representam
            registros internos da loja física.
          </span>
        </p>
      </div>

      {/* Lightbox acessível */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#15221B]/85 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden rounded-[2rem] bg-[#F9F8F4] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Fechar visualização"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1B2D23]/80 text-[#F9F8F4] transition-colors hover:bg-[#1B2D23]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative flex items-center justify-center bg-[#EAE4D9] max-h-[72vh] overflow-hidden">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[72vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_PHOTOS.length) %
                      GALLERY_PHOTOS.length
                  )
                }
                aria-label="Foto anterior"
                className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F9F8F4]/90 text-[#243B2E] shadow-md transition-colors hover:bg-[#FFFFFF]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                }
                aria-label="Próxima foto"
                className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F9F8F4]/90 text-[#243B2E] shadow-md transition-colors hover:bg-[#FFFFFF]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-6 py-5 bg-[#F9F8F4]">
              <div>
                <p className="text-xs font-medium text-[#4C6B57]">
                  {activePhoto.category} · Imagem ilustrativa
                </p>
                <p className="text-sm sm:text-base font-medium text-[#243B2E] mt-0.5">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="text-xs font-medium text-[#64736A] tabular-nums shrink-0">
                {selectedIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
