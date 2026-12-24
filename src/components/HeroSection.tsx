import { Star } from 'lucide-react';
import {
  BUSINESS_INFO,
  GENERATED_IMAGES,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/petPontoCao';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const banhoETosaUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.banhoETosa);
  const banhoUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.banho);

  return (
    <section
      id="inicio"
      className="relative pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Fundo sutil orgânico */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[85%] bg-gradient-to-b from-[#EDF1EC]/75 via-[#F5F4EE]/55 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Editorial */}
          <div className="flex flex-col justify-center lg:col-span-6 xl:col-span-5 lg:py-4">
            <p className="text-[0.8125rem] font-medium text-[#4C6B57] tracking-[0.01em] mb-4">
              Pet shop, banho e tosa · Centro, Cafelândia - PR
            </p>

            <h1 className="font-display text-balance text-[clamp(2.35rem,4.4vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#243B2E]">
              Seu pet merece carinho, cuidado e muito amor!
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-[1.0625rem] leading-[1.7] text-[#526158]">
              No Pet Ponto Cão, seu melhor amigo recebe todo o cuidado que merece.
              Deixe seu pet limpinho, cheiroso e ainda mais bonito!
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
              <a
                href={banhoETosaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#243B2E] px-7 py-3.5 text-sm font-semibold text-[#F9F8F4] shadow-[0_12px_28px_-12px_rgba(36,59,46,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3B5645] whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
                <span>AGENDAR BANHO E TOSA</span>
              </a>

              <a
                href={banhoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-[#4C6B57]/35 bg-[#FFFFFF]/85 px-7 py-3.5 text-sm font-semibold text-[#243B2E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4C6B57] hover:bg-[#EDF1EC] whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] shrink-0 text-[#4C6B57]" />
                <span>AGENDAR SOMENTE BANHO</span>
              </a>
            </div>

            {/* Indicação de confiança (texto limpo sem cápsula/pill) */}
            <a
              href="#avaliacoes"
              className="mt-8 inline-flex w-fit items-center gap-2.5 text-sm text-[#526158] transition-colors hover:text-[#243B2E]"
            >
              <span className="inline-flex items-center gap-0.5 text-[#C59633]" aria-hidden="true">
                <Star className="w-4 h-4 fill-[#C59633]" />
                <Star className="w-4 h-4 fill-[#C59633]" />
                <Star className="w-4 h-4 fill-[#C59633]" />
                <Star className="w-4 h-4 fill-[#C59633]" />
                <Star className="w-4 h-4 fill-[#C59633]" />
              </span>
              <span className="font-semibold text-[#243B2E] tabular-nums">
                {BUSINESS_INFO.rating}/{BUSINESS_INFO.ratingMax}
              </span>
              <span>no Google</span>
              <span aria-hidden="true" className="text-[#9BA89E]">·</span>
              <span className="tabular-nums underline decoration-[#D6DDD3] underline-offset-4">
                {BUSINESS_INFO.reviewCount} avaliações
              </span>
            </a>
          </div>

          {/* Coluna Fotografia Principal */}
          <div className="lg:col-span-6 xl:col-span-7 flex">
            <div className="relative w-full overflow-hidden rounded-[2rem] bg-[#E2E9E0] shadow-[0_28px_60px_-28px_rgba(36,59,46,0.28)] aspect-[16/11] lg:aspect-auto lg:min-h-[490px] lg:h-full">
              <SafeImage
                src={GENERATED_IMAGES.heroDog}
                alt="Cachorro recém-saído do banho e tosa com pelagem fofa e macia"
                loading="eager"
                decoding="sync"
                fallbackLabel="PET PONTO CÃO — Carinho e cuidado"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.025]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1B2D23]/20 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
