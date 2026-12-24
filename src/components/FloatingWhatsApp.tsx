import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/petPontoCao';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(WHATSAPP_MESSAGES.geral);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Pet Ponto Cão pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5B] focus-visible:ring-2 focus-visible:ring-[#1EBE5B]"
    >
      <WhatsAppIcon className="w-7 h-7" />
      <span className="pointer-events-none hidden md:block absolute right-16 whitespace-nowrap rounded-full bg-[#1B2D23] px-3.5 py-2 text-xs font-medium text-[#F9F8F4] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        Agendar pelo WhatsApp
      </span>
    </a>
  );
}
