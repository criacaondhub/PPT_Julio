import { TbArrowRight } from 'react-icons/tb'
import { Card, CardBody, CardTitle, Tag } from '@/components/ui/Card'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { DEFINICAO } from '@/config/content'

/** 04 · Uma venda não é passar o cartão — Claro */
export function S04Definicao() {
  const { title, cards } = DEFINICAO

  return (
    <Slide surface="light">
      <SlideHeader title={title} />

      <div className="my-auto grid grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-6">
        {cards.map((c, i) => (
          <div key={c.tag} className="contents">
            {i > 0 && (
              <Rise d={i} base={0.55} className="self-center">
                <span className="grid size-14 place-items-center rounded-pill border border-border bg-background text-accent shadow-card">
                  <TbArrowRight className="size-7" aria-hidden />
                </span>
              </Rise>
            )}
            <Rise d={i} base={0.5} className="flex">
              <Card variant={'focus' in c ? 'focus' : 'default'} className="flex-1 gap-6">
                <Tag variant={'focus' in c ? 'accent' : 'calm'}>{c.tag}</Tag>
                <CardTitle>{c.title}</CardTitle>
                <CardBody text={c.body} className="mt-auto" />
              </Card>
            </Rise>
          </div>
        ))}
      </div>
    </Slide>
  )
}
