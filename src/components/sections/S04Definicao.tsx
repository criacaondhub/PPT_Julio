import { TbArrowRight, TbCreditCard, TbMessageCircle, TbRoute } from 'react-icons/tb'
import { Card, CardBody, CardTitle, IconBadge, Tag } from '@/components/ui/Card'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { DEFINICAO } from '@/config/content'

const ICONS = [TbMessageCircle, TbRoute, TbCreditCard]

/** 04 · A venda não acontece no ato de passar o cartão — Claro */
export function S04Definicao() {
  const { title, cards } = DEFINICAO

  return (
    <Slide surface="light">
      <SlideHeader title={title} className="items-center text-center" />

      {/* Coluna do meio mais larga: o "Passa por" tem o título longo, e os três cards ficam com a mesma altura útil */}
      <div className="my-auto grid grid-cols-[1fr_auto_1.45fr_auto_1fr] items-stretch gap-6">
        {cards.map((c, i) => {
          const focus = 'focus' in c
          return (
            <div key={c.tag} className="contents">
              {i > 0 && (
                <Rise d={i} base={0.55} className="self-center">
                  <span className="grid size-14 place-items-center rounded-pill border border-border bg-background text-accent shadow-card">
                    <TbArrowRight className="size-7" aria-hidden />
                  </span>
                </Rise>
              )}
              <Rise d={i} base={0.5} className="flex">
                <Card variant={focus ? 'focus' : 'default'} className="flex-1 gap-6">
                  <div className="flex items-center justify-between">
                    <Tag variant={focus ? 'accent' : 'calm'}>{c.tag}</Tag>
                    <IconBadge icon={ICONS[i]} className="size-14" />
                  </div>
                  <CardTitle>{c.title}</CardTitle>
                  <CardBody text={c.body} className="mt-auto border-t border-border pt-5" />
                </Card>
              </Rise>
            </div>
          )
        })}
      </div>
    </Slide>
  )
}
