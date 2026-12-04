import { motion } from 'framer-motion'
import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { Card, CardBody, CardTitle, Tag } from '@/components/ui/Card'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { NETWORKING } from '@/config/content'
import { EASE } from '@/lib/motion'

const PHOTO_MASK =
  'linear-gradient(to left, #000 50%, transparent 100%), linear-gradient(to top, transparent 0%, #000 18%)'

/** Foto do consultório sangrando à direita (design-system.md §4, uso opcional aprovado). */
function BleedPhoto() {
  const { photo } = NETWORKING
  return (
    <motion.img
      src={photo.src}
      alt={photo.alt}
      className="absolute inset-y-0 right-0 h-full w-[560px] object-cover object-[60%_center] saturate-[0.85]"
      style={{ maskImage: PHOTO_MASK, WebkitMaskImage: PHOTO_MASK, maskComposite: 'intersect', WebkitMaskComposite: 'source-in' }}
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: EASE }}
    />
  )
}

/** 32 · Onde vocês vão buscar isso depois de hoje? — Escuro */
export function S32Networking() {
  const { eyebrow, title, cards, lead } = NETWORKING

  return (
    <Slide surface="dark" backdrop={<AuroraBackdrop anchor="bottom-left" />} bleed={<BleedPhoto />}>
      <div className="my-auto">
        {/* Título em uma linha (h2-sm); cards e conclusão ficam na coluna à esquerda da foto */}
        <SlideHeader eyebrow={eyebrow} title={title} size="h2-sm" className="whitespace-nowrap" />

        <div className="mt-heading grid max-w-[1000px] grid-cols-2 gap-grid">
          {cards.map((c, i) => {
            const focus = 'focus' in c
            return (
              <Rise key={c.tag} d={i} base={0.6} className="flex">
                <Card variant={focus ? 'focus' : 'default'} dense className="flex-1 gap-4">
                  <Tag variant={focus ? 'accent' : 'calm'}>{c.tag}</Tag>
                  <CardTitle>{c.title}</CardTitle>
                  <CardBody text={c.body} className="text-body-sm" />
                </Card>
              </Rise>
            )
          })}
        </div>

        <Rise base={1.1} className="mt-14 max-w-[1000px] border-l-4 border-accent-on-dark/50 pl-8 text-lead text-on-dark/70">
          <p>{lead}</p>
        </Rise>
      </div>
    </Slide>
  )
}
