import { ExternalLink, MessageSquareQuote, ShieldCheck, Star } from 'lucide-react';
import { BUSINESS_INFO, GOOGLE_MAPS_LINKS } from '../data/petPontoCao';
import { Reveal } from './Reveal';

const REVIEW_CARDS = [
  {
    id: 'avaliacoes-reais',
    icon: ShieldCheck,
    title: 'Avaliações verificadas no Google',
    body: 'Para preservar a transparência com você, não exibimos frases fictícias neste site. Todas as opiniões públicas estão disponíveis diretamente no perfil do Google.',
  },
  {
    id: 'nota-publica',
    icon: Star,
    title: 'Reconhecimento da região',
    body: `Com média pública de ${BUSINESS_INFO.rating} de ${BUSINESS_INFO.ratingMax} estrelas em ${BUSINESS_INFO.reviewCount} avaliações no Google, seguimos dedicados a oferecer um atendimento cuidadoso em Cafelândia.`,
  },
  {
    id: 'sua-experiencia',
    icon: MessageSquareQuote,
    title: 'Compartilhe sua experiência',
    body: 'Já trouxe seu melhor amigo ao Pet Ponto Cão? Consulte os comentários de outros tutores ou deixe sua avaliação pública diretamente no Google.',
  },
] as const;

export function ReviewsSection() {
  return (
    <section
      id="avaliacoes"
      className="py-20 sm:py-24 lg:py-28 bg-[#F3EFE6]/65 border-t border-[#E6E0D3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-[0.8125rem] font-medium text-[#4C6B57] mb-3">
              Avaliações no Google
            </p>
            <h2 className="font-display text-balance text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#243B2E]">
              Quem ama seu pet, confia no Pet Ponto Cão!
            </h2>
          </Reveal>

          {/* Resumo da avaliação pública */}
          <Reveal delayMs={80} className="lg:col-span-5 lg:justify-self-end">
            <div className="inline-flex flex-wrap items-center gap-5 rounded-[1.75rem] bg-[#FFFFFF] border border-[#E2DCCE] px-7 py-5 shadow-[0_14px_34px_-22px_rgba(36,59,46,0.22)]">
              <span className="font-display text-5xl font-medium tracking-tight text-[#243B2E] tabular-nums leading-none">
                {BUSINESS_INFO.rating}
              </span>
              <div>
                <div
                  className="flex items-center gap-1 text-[#C59633]"
                  aria-label={`${BUSINESS_INFO.rating} de ${BUSINESS_INFO.ratingMax} estrelas`}
                >
                  <Star className="w-4 h-4 fill-[#C59633]" aria-hidden="true" />
                  <Star className="w-4 h-4 fill-[#C59633]" aria-hidden="true" />
                  <Star className="w-4 h-4 fill-[#C59633]" aria-hidden="true" />
                  <Star className="w-4 h-4 fill-[#C59633]" aria-hidden="true" />
                  <Star className="w-4 h-4 fill-[#C59633]" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#243B2E] tabular-nums">
                  {BUSINESS_INFO.rating} de {BUSINESS_INFO.ratingMax} estrelas
                </p>
                <p className="text-xs text-[#64736A] tabular-nums">
                  {BUSINESS_INFO.reviewCount} avaliações no Google
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Cards informativos de prova social transparente (sem depoimentos inventados) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEW_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.id} delayMs={index * 60} className="flex">
                <div className="flex w-full flex-col rounded-[1.75rem] bg-[#FFFFFF] border border-[#E4DFD3] p-7 sm:p-8">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF1EC] text-[#4C6B57]">
                    <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-medium text-[#243B2E]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.68] text-[#526158]">
                    {card.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delayMs={120}>
          <div className="mt-10 flex justify-start sm:justify-center">
            <a
              href={GOOGLE_MAPS_LINKS.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-[#243B2E]/25 bg-[#FFFFFF] px-7 py-3 text-sm font-semibold text-[#243B2E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#243B2E] hover:bg-[#243B2E] hover:text-[#F9F8F4]"
            >
              <span>CONSULTAR AVALIAÇÕES NO GOOGLE</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
