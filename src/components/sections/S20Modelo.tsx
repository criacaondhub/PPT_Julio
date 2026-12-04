import { motion } from 'framer-motion'
import { TbArrowRight, TbPointFilled } from 'react-icons/tb'
import { Card, CardTitle, IconList, Tag } from '@/components/ui/Card'
import { useDeck } from '@/components/ui/deck-context'
import { Avatar } from '@/components/ui/Extras'
import { Fragment } from '@/components/ui/Fragment'
import { RichText } from '@/components/ui/RichText'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { MODELO } from '@/config/content'
import { EASE } from '@/lib/motion'

/*
 * Geometria dos laços (mesma do original): 4 cartões de 380px + 3 conectores de 48px = 1664px.
 * Centros dos cartões: 190 · 618 · 1046 · 1474.
 *
 * Cliques (na ordem das notas do apresentador):
 * 1 Demanda · 2 Pré-venda · 3 Venda · 4 Pós-venda · 5 laço da Reativação · 6 laço da Indicação
 */
const AT_REATIVACAO = 5
const AT_INDICACAO = 6

/** 20 · A venda da clínica, de ponta a ponta — Claro · container largo · 6 cliques */
export function S20Modelo() {
  const { step } = useDeck()
  const { eyebrow, title, cards, daniPhoto, loopReativacao, loopIndicacao } = MODELO

  // Laço desenhado (pathLength 0 → 1) quando o clique dele chega; seta aparece no fim do traço.
  // A opacidade esconde a ponta arredondada, que apareceria como um ponto mesmo com comprimento zero.
  const draw = (at: number) => ({
    initial: false as const,
    animate: { pathLength: step >= at ? 1 : 0, opacity: step >= at ? 1 : 0 },
    transition: { pathLength: { duration: 1.2, ease: EASE }, opacity: { duration: 0.2 } },
  })
  const arrowHead = (at: number) => ({
    initial: false as const,
    animate: { opacity: step >= at ? 1 : 0 },
    transition: { duration: 0.3, delay: step >= at ? 1 : 0 },
  })

  return (
    <Slide surface="light" wide>
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mx-auto mt-10 w-[1664px]">
        <div className="flex items-stretch">
          {cards.map((c, i) => {
            const focus = 'focus' in c
            const at = i + 1
            return (
              <div key={c.tag} className="contents">
                {i > 0 && (
                  <Fragment at={at} className="flex w-12 shrink-0 items-center justify-center text-text-muted">
                    <TbArrowRight className="size-8" aria-hidden />
                  </Fragment>
                )}
                <Fragment at={at} className="flex w-[380px] shrink-0">
                  <Card variant={focus ? 'focus' : 'default'} dense className="flex-1 gap-3">
                    <Tag variant={focus ? 'accent' : 'calm'}>{c.tag}</Tag>
                    <CardTitle className="mt-1">{c.title}</CardTitle>
                    <p className="flex items-center gap-3 text-body-sm font-semibold text-accent">
                      {'dani' in c && <Avatar src={daniPhoto} alt="Daniel Lara" size={40} />}
                      {c.role}
                    </p>
                    <IconList items={c.items} icon={TbPointFilled} className="mt-2 gap-2 [&_li]:text-body-sm" />
                  </Card>
                </Fragment>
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
              {...draw(AT_REATIVACAO)}
            />
            <motion.polygon points="605,22 618,4 631,22" fill="var(--color-text)" {...arrowHead(AT_REATIVACAO)} />
            <motion.path
              d="M1474 4 V164 H190 V20"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="5"
              strokeLinecap="round"
              {...draw(AT_INDICACAO)}
            />
            <motion.polygon points="177,22 190,4 203,22" fill="var(--color-accent)" {...arrowHead(AT_INDICACAO)} />
          </svg>
          <Fragment at={AT_REATIVACAO} className="absolute top-[54px] left-[650px] w-[470px] text-body-sm text-text">
            <p>
              <RichText text={loopReativacao} />
            </p>
          </Fragment>
          <Fragment at={AT_INDICACAO} className="absolute top-[92px] left-[222px] w-[380px] text-body-sm text-accent">
            <p>
              <RichText text={loopIndicacao} highlightClassName="text-accent" />
            </p>
          </Fragment>
        </div>
      </div>
    </Slide>
  )
}
