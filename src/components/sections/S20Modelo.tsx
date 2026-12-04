import { motion } from 'framer-motion'
import { TbArrowRight, TbPointFilled } from 'react-icons/tb'
import { Card, CardTitle, IconList, Tag } from '@/components/ui/Card'
import { Avatar } from '@/components/ui/Extras'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { MODELO } from '@/config/content'
import { EASE } from '@/lib/motion'

/*
 * Geometria dos laços (mesma do original): 4 cartões de 380px + 3 conectores de 48px = 1664px.
 * Centros dos cartões: 190 · 618 · 1046 · 1474.
 */
const draw = (delay: number) => ({
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { duration: 1.3, ease: EASE, delay },
})
const appear = (delay: number) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4, delay },
})

/** 20 · A venda da clínica, de ponta a ponta — Claro · container largo */
export function S20Modelo() {
  const { eyebrow, title, cards, daniPhoto, loopReativacao, loopIndicacao } = MODELO

  return (
    <Slide surface="light" wide>
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mx-auto mt-10 w-[1664px]">
        <div className="flex items-stretch">
          {cards.map((c, i) => {
            const focus = 'focus' in c
            return (
              <div key={c.tag} className="contents">
                {i > 0 && (
                  <Rise d={i} base={0.6} className="flex w-12 shrink-0 items-center justify-center text-text-muted">
                    <TbArrowRight className="size-8" aria-hidden />
                  </Rise>
                )}
                <Rise d={i} base={0.5} className="flex w-[380px] shrink-0">
                  <Card variant={focus ? 'focus' : 'default'} dense className="flex-1 gap-3">
                    <Tag variant={focus ? 'accent' : 'calm'}>{c.tag}</Tag>
                    <CardTitle className="mt-1">{c.title}</CardTitle>
                    <p className="flex items-center gap-3 text-body-sm font-semibold text-accent">
                      {'dani' in c && <Avatar src={daniPhoto} alt="Daniel Lara" size={40} />}
                      {c.role}
                    </p>
                    <IconList items={c.items} icon={TbPointFilled} className="mt-2 gap-2 [&_li]:text-body-sm" />
                  </Card>
                </Rise>
              </div>
            )
          })}
        </div>

        {/* Laços de retorno: reativação (tracejado) e indicação (accent) */}
        <div className="relative h-[190px]">
          <svg
            width="1664"
            height="190"
            viewBox="0 0 1664 190"
            className="absolute inset-0"
            aria-label="Dois laços de retorno: a reativação leva os perdidos da venda de volta para a pré-venda; a indicação leva o paciente que fechou de volta para a demanda"
          >
            <motion.path
              d="M1046 4 V44 H618 V20"
              fill="none"
              stroke="var(--color-text)"
              strokeWidth="4"
              strokeDasharray="12 8"
              {...draw(1.3)}
            />
            <motion.polygon points="605,22 618,4 631,22" fill="var(--color-text)" {...appear(2.5)} />
            <motion.path
              d="M1474 4 V164 H190 V20"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="5"
              strokeLinecap="round"
              {...draw(1.7)}
            />
            <motion.polygon points="177,22 190,4 203,22" fill="var(--color-accent)" {...appear(2.9)} />
          </svg>
          <Rise base={2.3} className="absolute top-[54px] left-[650px] w-[470px] text-body-sm text-text">
            <p>
              <RichText text={loopReativacao} />
            </p>
          </Rise>
          <Rise base={2.7} className="absolute top-[92px] left-[222px] w-[380px] text-body-sm text-accent">
            <p>
              <RichText text={loopIndicacao} highlightClassName="text-accent" />
            </p>
          </Rise>
        </div>
      </div>
    </Slide>
  )
}
