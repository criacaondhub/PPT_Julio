import { TbBolt, TbCircleCheck, TbMessages, TbPhoneCall } from 'react-icons/tb'
import { Card, IconBadge, IconList, Tag } from '@/components/ui/Card'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { AUTOMACAO } from '@/config/content'

/** Ícone de cada item que continua humano: conversa, ligação, fechamento. */
const HUMAN_ICONS = [TbMessages, TbPhoneCall, TbCircleCheck]

/** 31 · Semiautomatize. Quem conduz é gente. — Claro */
export function S31Automacao() {
  const { eyebrow, title, left, right, lead } = AUTOMACAO

  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mt-heading grid grid-cols-[1.3fr_1fr] items-stretch gap-grid">
        <Rise base={0.6} className="flex">
          <Card className="flex-1 gap-6">
            <Tag variant="calm">{left.tag}</Tag>
            <IconList items={left.items} icon={TbBolt} />
          </Card>
        </Rise>

        {/* Segundo quadro: mesma altura do primeiro, três itens grandes distribuídos com divisórias */}
        <Rise d={1} base={0.6} className="flex">
          <Card variant="focus" className="flex-1 gap-2">
            <Tag>{right.tag}</Tag>
            <div className="mt-2 flex flex-1 flex-col justify-between divide-y divide-border">
              {right.items.map((item, i) => (
                <div key={item} className="flex flex-1 items-center gap-5 py-4">
                  <IconBadge icon={HUMAN_ICONS[i]} className="size-14" />
                  <p className="text-h3 font-semibold text-text">{item}</p>
                </div>
              ))}
            </div>
          </Card>
        </Rise>
      </div>

      <div className="flex-1" />
      <Rise base={1.1} className="text-lead text-text-body">
        <p>
          <RichText text={lead} />
        </p>
      </Rise>
    </Slide>
  )
}
