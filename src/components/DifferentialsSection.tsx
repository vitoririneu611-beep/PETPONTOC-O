import { Handshake, Heart, Leaf, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, DIFFERENTIALS } from '../data/petPontoCao';
import { Reveal } from './Reveal';

const iconMap = {
  handshake: Handshake,
  heart: Heart,
  leaf: Leaf,
  shield: ShieldCheck,
} as const;

export function DifferentialsSection() {
  return (
    <section
      id="sobre"
      className="py-20 sm:py-24 lg:py-28 bg-[#EDF1EC] border-y border-[#DCE3D9]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Coluna institucional / Sobre nós */}
          <Reveal className="lg:col-span-5">
            <p className="text-[0.8125rem] font-medium text-[#4C6B57] mb-3">
              Sobre nós
            </p>
            <h2 className="font-display text-balance text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#243B2E]">
              Seu pet em boas mãos!
            </h2>
            <p className="mt-5 text-base leading-[1.75] text-[#526158] max-w-lg">
              No {BUSINESS_INFO.name}, em {BUSINESS_INFO.cityState}, cada atendimento
              é conduzido com calma, respeito e dedicação. Nosso objetivo é que você
              tenha tranquilidade ao deixar quem você ama e que seu pet volte para casa
              feliz, confortável e bem cuidado.
            </p>
            <p className="mt-4 text-sm font-medium text-[#4C6B57]">
              {BUSINESS_INFO.addressLine} · {BUSINESS_INFO.cityState}
            </p>
          </Reveal>

          {/* Coluna Diferenciais em grade limpa com divisórias sutis */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2">
            {DIFFERENTIALS.map((item, index) => {
              const Icon = iconMap[item.icon];
              return (
                <Reveal key={item.id} delayMs={index * 60}>
                  <div className="flex flex-col gap-4 py-7 border-t border-[#CDD7CA]">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFFFF] text-[#4C6B57] shadow-[0_8px_20px_-14px_rgba(36,59,46,0.28)]">
                      <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-[1.35rem] font-medium leading-[1.28] text-[#243B2E] max-w-[16rem]">
                      {item.title}
                    </h3>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
