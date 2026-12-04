import { TbBolt, TbUserCheck } from 'react-icons/tb'
import { Card, IconList, Tag } from '@/components/ui/Card'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { AUTOMACAO } from '@/config/content'

/** 31 · Semiautomatize. Quem conduz é gente. — Claro */
export function S31Automacao() {
  const { eyebrow, title, left, right, lead } = AUTOMACAO

  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mt-heading grid grid-cols-[1.35fr_1fr] items-start gap-grid">
        <Rise base={0.6} className="flex">
          <Card className="flex-1 gap-6">
            <Tag variant="calm">{left.tag}</Tag>
            <IconList items={left.items} icon={TbBolt} />
          </Card>
        </Rise>
        <Rise d={1} base={0.6} className="flex">
          <Card variant="focus" className="flex-1 gap-6">
            <Tag>{right.tag}</Tag>
            <IconList items={right.items} icon={TbUserCheck} />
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
