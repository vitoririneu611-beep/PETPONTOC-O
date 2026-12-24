import { ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/petPontoCao';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ServicesSection() {
  return (
    <section id="servicos" className="py-20 sm:py-24 lg:py-28 bg-[#F9F8F4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-medium text-[#4C6B57] mb-3">
              Nossos serviços
            </p>
            <h2 className="font-display text-balance text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#243B2E]">
              Um cuidado especial para seu melhor amigo
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 70} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-[1.75rem] bg-[#FFFFFF] border border-[#DFE4DC] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(36,59,46,0.18)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDF1EC]">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    fallbackLabel={service.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.01em] text-[#243B2E]">
                      {service.number}. {service.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 text-[0.96875rem] leading-[1.68] text-[#526158] flex-1">
                    {service.description}
                  </p>

                  <div className="mt-7 pt-5 border-t border-[#ECEFE9]">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] w-full items-center justify-between gap-2 rounded-full bg-[#EDF1EC] px-4 sm:px-5 py-3 text-[0.75rem] xl:text-[0.8125rem] font-semibold uppercase tracking-[0.03em] text-[#243B2E] transition-colors duration-200 hover:bg-[#243B2E] hover:text-[#F9F8F4]"
                    >
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        {service.ctaLabel}
                      </span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 opacity-75" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
