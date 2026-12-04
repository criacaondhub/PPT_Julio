import { TbArrowRight } from 'react-icons/tb'
import { Card, CardBody, Tag } from '@/components/ui/Card'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { DUAS_ETAPAS } from '@/config/content'
import { cn } from '@/lib/utils'

/** 13 · Toda venda tem duas etapas — Claro */
export function S13DuasEtapas() {
  const { eyebrow, title, cards } = DUAS_ETAPAS

  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="my-auto grid grid-cols-[1fr_auto_1fr] items-stretch gap-6">
        {cards.map((c, i) => {
          const focus = 'focus' in c
          return (
            <div key={c.tag} className="contents">
              {i > 0 && (
                <Rise d={i} base={0.6} className="self-center">
                  <span className="grid size-16 place-items-center rounded-pill bg-(image:--gradient-accent-btn) text-on-dark shadow-btn-accent">
                    <TbArrowRight className="size-8" aria-hidden />
                  </span>
                </Rise>
              )}
              <Rise d={i} base={0.5} className="flex">
                <Card variant={focus ? 'focus' : 'default'} className="flex-1 gap-6">
                  {/* Número da etapa ao lado da pílula */}
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        'grid size-12 shrink-0 place-items-center rounded-pill border-2 font-mono text-tag font-semibold tabular-nums',
                        focus ? 'border-accent text-accent' : 'border-text/15 text-text-body',
                      )}
                      aria-hidden
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Tag variant={focus ? 'accent' : 'calm'}>{c.tag}</Tag>
                  </div>
                  <h3 className="text-h2-sm text-text">{c.title}</h3>
                  <CardBody text={c.body} />
                  <p className="mt-auto border-t border-border pt-5 text-body text-text-body">
                    <RichText text={c.owner} />
                  </p>
                </Card>
              </Rise>
            </div>
          )
        })}
      </div>
    </Slide>
  )
}
