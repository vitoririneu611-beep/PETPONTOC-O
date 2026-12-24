import { PawPrint } from 'lucide-react';
import {
  BUSINESS_INFO,
  NAV_LINKS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/petPontoCao';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1B2D23] text-[#DCE4DA]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Marca */}
          <div className="lg:col-span-4">
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 text-[#F9F8F4]"
            >
              <PawPrint className="w-5 h-5 text-[#A5BBA1]" strokeWidth={2} aria-hidden="true" />
              <span className="font-display text-xl font-semibold tracking-tight">
                {BUSINESS_INFO.name}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-[1.75] text-[#B8C6B6]">
              {BUSINESS_INFO.tagline}
            </p>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.geral)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#45604F] px-5 py-2.5 text-xs font-semibold text-[#F9F8F4] transition-colors hover:bg-[#2B4335] hover:border-[#6A8A74]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#A5BBA1]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#A5BBA1]">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#DCE4DA] hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#avaliacoes"
                  className="text-[#DCE4DA] hover:text-[#FFFFFF] transition-colors"
                >
                  Avaliações
                </a>
              </li>
              <li>
                <a
                  href="#agendamento"
                  className="text-[#DCE4DA] hover:text-[#FFFFFF] transition-colors"
                >
                  Agendamento
                </a>
              </li>
            </ul>
          </div>

          {/* Endereço */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#A5BBA1]">
              Endereço e Contato
            </h3>
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#DCE4DA]">
              <p>{BUSINESS_INFO.addressLine}</p>
              <p>
                {BUSINESS_INFO.cityState} · {BUSINESS_INFO.cep}
              </p>
              <p className="pt-1 tabular-nums">
                Telefone:{' '}
                <a
                  href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                  className="hover:text-[#FFFFFF] underline underline-offset-4 decoration-[#45604F]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Horários resumidos */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#A5BBA1]">
              Horários
            </h3>
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#DCE4DA] tabular-nums">
              <p>Seg. a Sex.: 08h às 18h</p>
              <p>Sábado: 08h às 12h</p>
              <p className="text-[#9CB09A]">Domingo: Fechado</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#2E4537] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#9FB29D]">
          <p>
            © {currentYear} {BUSINESS_INFO.name}. Todos os direitos reservados.
          </p>
          <p>{BUSINESS_INFO.cityState}</p>
        </div>
      </div>
    </footer>
  );
}
