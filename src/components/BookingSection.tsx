import {
  BUSINESS_INFO,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/petPontoCao';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function BookingSection() {
  const banhoUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.banho);
  const banhoETosaUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.banhoETosa);

  return (
    <section
      id="agendamento"
      className="py-20 sm:py-24 lg:py-28 bg-[#E2E9E0] border-y border-[#CFD9CC]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10 text-center">
        <Reveal>
          <p className="text-[0.8125rem] font-medium text-[#3B5645] mb-3">
            Agendamento rápido
          </p>
          <h2 className="font-display text-balance text-[clamp(2.15rem,4vw,3.35rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#243B2E] mx-auto max-w-2xl">
            Vamos deixar seu pet ainda mais lindo?
          </h2>
          <p className="mt-5 mx-auto max-w-xl text-base sm:text-[1.0625rem] leading-[1.7] text-[#3F5347]">
            Escolha o serviço e fale diretamente com nossa equipe pelo WhatsApp.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <a
              href={banhoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[58px] items-center justify-center gap-2.5 rounded-full border border-[#243B2E]/25 bg-[#FFFFFF] px-6 sm:px-8 py-4 text-sm sm:text-[0.9375rem] font-semibold text-[#243B2E] shadow-[0_14px_30px_-18px_rgba(36,59,46,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#243B2E] hover:bg-[#F9F8F4] whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0 text-[#4C6B57]" />
              <span>QUERO AGENDAR BANHO</span>
            </a>

            <a
              href={banhoETosaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[58px] items-center justify-center gap-2.5 rounded-full bg-[#243B2E] px-6 sm:px-8 py-4 text-sm sm:text-[0.9375rem] font-semibold text-[#F9F8F4] shadow-[0_18px_36px_-18px_rgba(36,59,46,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3B5645] whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>QUERO AGENDAR BANHO E TOSA</span>
            </a>
          </div>

          <p className="mt-7 text-sm text-[#4A5E52] tabular-nums">
            WhatsApp: {BUSINESS_INFO.phoneDisplay}
            <span aria-hidden="true" className="mx-2 text-[#8E9F93]">·</span>
            {BUSINESS_INFO.cityState}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
