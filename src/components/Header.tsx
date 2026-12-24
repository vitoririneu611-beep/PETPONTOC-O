import { useEffect, useState } from 'react';
import { Menu, PawPrint, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  NAV_LINKS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/petPontoCao';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.geral);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#F9F8F4]/95 backdrop-blur-md border-b border-[#D6DDD3]/90'
          : 'bg-[#F9F8F4]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zona 1: Marca (uma linha com ícone de patinha) */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 text-[#243B2E] whitespace-nowrap shrink-0 group"
          onClick={() => setMenuOpen(false)}
        >
          <PawPrint
            className="w-5 h-5 text-[#4C6B57] transition-transform duration-200 group-hover:-rotate-12"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="font-display text-lg sm:text-[1.2rem] font-semibold tracking-tight">
            {BUSINESS_INFO.name}
          </span>
        </a>

        {/* Zona 2: Navegação desktop (5 links concisos em linha única) */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-[0.9rem] font-medium text-[#526158]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-underline hover:text-[#243B2E] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal + botão mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#243B2E] px-5 py-2.5 text-[0.8125rem] font-semibold tracking-[0.02em] text-[#F9F8F4] transition-colors duration-200 hover:bg-[#3B5645] whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>AGENDAR PELO WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#243B2E] hover:bg-[#EDF1EC] transition-colors lg:hidden"
          >
            {menuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.8} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      {/* Menu responsivo mobile */}
      {menuOpen && (
        <div
          id="menu-mobile"
          className="lg:hidden border-t border-[#D6DDD3] bg-[#F9F8F4] px-5 pb-6 pt-3 shadow-[0_18px_36px_-18px_rgba(36,59,46,0.2)]"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col divide-y divide-[#E4E8E1]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center text-base font-medium text-[#243B2E] hover:text-[#4C6B57] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#243B2E] px-6 py-3 text-sm font-semibold text-[#F9F8F4] transition-colors hover:bg-[#3B5645]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>AGENDAR PELO WHATSAPP</span>
          </a>
        </div>
      )}
    </header>
  );
}
