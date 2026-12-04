import { TbCheck, TbCircle } from 'react-icons/tb'
import { Card, IconList, Tag } from '@/components/ui/Card'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { NUMEROS } from '@/config/content'

/** 29 · Os números que você olha, e os que deveria olhar — Claro */
export function S29Numeros() {
  const { eyebrow, title, left, right } = NUMEROS

  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mt-heading grid grid-cols-[1fr_1.35fr] items-start gap-grid">
        <Rise base={0.6} className="flex">
          {/* Brilho vermelho bem leve: o lado "errado" da comparação */}
          <Card className="flex-1 gap-6 border-no/25 shadow-glow-no">
            <Tag variant="calm">{left.tag}</Tag>
            <IconList items={left.items} icon={TbCircle} iconClassName="text-text-muted" />
          </Card>
        </Rise>
        <Rise d={1} base={0.6} className="flex">
          <Card variant="focus" className="flex-1 gap-6">
            <Tag>{right.tag}</Tag>
            <IconList items={right.items} icon={TbCheck} />
          </Card>
        </Rise>
      </div>
    </Slide>
  )
}
