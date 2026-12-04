import { motion } from 'framer-motion'
import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { Avatar } from '@/components/ui/Extras'
import { CountUp } from '@/components/ui/Numbers'
import { RevealHeadline } from '@/components/ui/RevealHeadline'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { QUEM_SOU } from '@/config/content'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

const PHOTO_MASK =
  'linear-gradient(to right, #000 62%, transparent 100%), linear-gradient(to top, transparent 0%, #000 16%)'

/** Foto de composição sangrando à esquerda, dissolvendo no fundo (design-system.md §4). */
function BleedPhoto() {
  const { photo } = QUEM_SOU
  return (
    <motion.img
      src={photo.src}
      alt={photo.alt}
      className="absolute inset-y-0 left-0 h-full w-[640px] object-cover object-[center_20%]"
      style={{ maskImage: PHOTO_MASK, WebkitMaskImage: PHOTO_MASK, maskComposite: 'intersect', WebkitMaskComposite: 'source-in' }}
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: EASE }}
    />
  )
}

/** 03 · Quem sou — Escuro */
export function S03QuemSou() {
  const { name, lead, bio, ndLogo, nd, stats, clientsLabel, clients, expertsLabel, experts } = QUEM_SOU

  return (
    // Container largo: o texto ganha largura à direita da foto e as faixas de baixo respiram.
    <Slide
      surface="dark"
      wide
      backdrop={<AuroraBackdrop anchor="bottom-right" />}
      bleed={<BleedPhoto />}
      className="pl-[520px]"
    >
      <div className="my-auto">
        <RevealHeadline as="h2" parts={[{ text: name }]} className="text-h2 text-on-dark" delay={0.3} />
        <Rise base={0.5} className="mt-2 text-lead text-on-dark/70">
          <p>{lead}</p>
        </Rise>

        <div className="mt-9 flex flex-col gap-3.5">
          {bio.map((line, i) => (
            <Rise key={line} d={i} base={0.65} className="flex items-baseline gap-4 text-body-sm text-on-dark/70">
              <span className="size-2 shrink-0 -translate-y-1 rounded-pill bg-accent-on-dark" aria-hidden />
              <p>
                <RichText text={line} />
              </p>
            </Rise>
          ))}
        </div>

        <Rise base={1.3} className="mt-11 flex flex-col border-t border-on-dark/15 pt-10">
          <div className="flex items-center gap-6">
            <img src={ndLogo.src} alt={ndLogo.alt} width={ndLogo.width} height={ndLogo.height} className="h-9 w-auto shrink-0" />
            <p className="text-body-sm text-on-dark/70">
              <RichText text={nd} />
            </p>
          </div>

          <div className="mt-10 grid grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label}>
                <p className="text-h2-sm font-semibold text-accent-on-dark">
                  <CountUp value={s.value} delay={1.4 + i * 0.12} />
                </p>
                <p className="mt-1 text-caption text-on-dark/60">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Clientes e experts: rótulos numa coluna fixa, logos e avatares alinhados na mesma régua */}
          <div className="mt-11 grid grid-cols-[250px_1fr] items-center gap-x-6 gap-y-9">
            <p className="text-caption text-on-dark/60">{clientsLabel}</p>
            <div className="flex items-center justify-between pr-6">
              {clients.map((c) => (
                <img
                  key={c.name}
                  src={c.logo}
                  alt={c.name}
                  className={cn('w-auto opacity-85', c.mono && 'brightness-0 invert')}
                  style={{ height: c.height, translate: `0 ${'offsetY' in c ? c.offsetY : 0}px` }}
                />
              ))}
            </div>

            <p className="text-caption text-on-dark/60">{expertsLabel}</p>
            <div className="flex items-center justify-between">
              {experts.map((e) => (
                <div key={e.name} className="flex items-center gap-3.5">
                  <Avatar src={e.photo} alt={e.name.replace('\n', ' ')} size={60} />
                  <p className="text-body-sm leading-tight whitespace-nowrap text-on-dark">
                    <RichText text={e.name} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Rise>
      </div>
    </Slide>
  )
}
