import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  GOOGLE_MAPS_LINKS,
  OPENING_HOURS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/petPontoCao';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function LocationSection() {
  const todayIndex = new Date().getDay();
  const whatsappUrl = buildWhatsAppUrl(WHATSAPP_MESSAGES.geral);

  return (
    <section id="localizacao" className="py-20 sm:py-24 lg:py-28 bg-[#F9F8F4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-medium text-[#4C6B57] mb-3">
              Localização e contato
            </p>
            <h2 className="font-display text-balance text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#243B2E]">
              Venha conhecer o Pet Ponto Cão!
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Coluna de informações */}
          <Reveal className="lg:col-span-5 flex">
            <div className="flex w-full flex-col justify-between rounded-[2rem] bg-[#FFFFFF] border border-[#DFE4DC] p-7 sm:p-9">
              <div>
                <h3 className="font-display text-2xl font-medium text-[#243B2E]">
                  {BUSINESS_INFO.name}
                </h3>

                {/* Endereço e telefone */}
                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF1EC] text-[#4C6B57]">
                      <MapPin className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#64736A]">Endereço</p>
                      <p className="mt-0.5 text-[0.9375rem] leading-relaxed text-[#243B2E]">
                        {BUSINESS_INFO.addressLine}, {BUSINESS_INFO.cityState},{' '}
                        {BUSINESS_INFO.cep}.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EDF1EC] text-[#4C6B57]">
                      <Phone className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#64736A]">Telefone / WhatsApp</p>
                      <a
                        href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                        className="mt-0.5 inline-block text-[0.96875rem] font-semibold text-[#243B2E] tabular-nums hover:text-[#4C6B57] transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Horários publicados */}
                <div className="mt-8 pt-6 border-t border-[#ECEFE9]">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#243B2E] mb-4">
                    <Clock className="w-4 h-4 text-[#4C6B57]" strokeWidth={1.9} aria-hidden="true" />
                    <span>Horários de atendimento</span>
                  </div>

                  <dl className="divide-y divide-[#F0F2EE] text-sm">
                    {OPENING_HOURS.map((item) => {
                      const isToday = item.dayIndex === todayIndex;
                      return (
                        <div
                          key={item.day}
                          className={`flex items-center justify-between gap-4 py-2.5 ${
                            isToday ? 'text-[#243B2E] font-semibold' : 'text-[#526158]'
                          }`}
                        >
                          <dt className="flex items-center gap-2">
                            <span>{item.day}</span>
                            {isToday && (
                              <span className="text-xs font-medium text-[#4C6B57]">
                                · Hoje
                              </span>
                            )}
                          </dt>
                          <dd
                            className={`tabular-nums ${
                              item.isClosed ? 'text-[#7A847D]' : ''
                            }`}
                          >
                            {item.hours}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>

              {/* Botões de ação */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={GOOGLE_MAPS_LINKS.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#243B2E] px-5 py-3 text-[0.8125rem] font-semibold text-[#F9F8F4] transition-colors duration-200 hover:bg-[#3B5645] whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>COMO CHEGAR</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#4C6B57]/35 bg-[#EDF1EC]/70 px-5 py-3 text-[0.8125rem] font-semibold text-[#243B2E] transition-colors duration-200 hover:border-[#4C6B57] hover:bg-[#EDF1EC] whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#4C6B57]" />
                  <span>FALAR PELO WHATSAPP</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Coluna Mapa incorporado do Google Maps */}
          <Reveal delayMs={80} className="lg:col-span-7 flex">
            <div className="flex w-full flex-col overflow-hidden rounded-[2rem] border border-[#DFE4DC] bg-[#EDF1EC] min-h-[380px] lg:min-h-full">
              <iframe
                title={`Mapa de localização da ${BUSINESS_INFO.name} em Cafelândia - PR`}
                src={GOOGLE_MAPS_LINKS.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full flex-1 min-h-[360px] lg:min-h-[520px] border-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FFFFFF] px-6 py-3.5 border-t border-[#ECEFE9] text-xs text-[#64736A]">
                <span>{BUSINESS_INFO.fullAddress}</span>
                <a
                  href={GOOGLE_MAPS_LINKS.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#4C6B57] hover:text-[#243B2E] underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  Abrir no Google Maps
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
