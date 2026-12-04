import { TbCalendarCheck, TbFileText, TbMasksTheater, TbSpy } from 'react-icons/tb'
import { Card, CardBody, CardTitle, IconBadge } from '@/components/ui/Card'
import { Callout } from '@/components/ui/Extras'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { CURSO_IGUAL } from '@/config/content'

const ICONS = [TbFileText, TbCalendarCheck, TbMasksTheater, TbSpy]

/** 28 · "Mandei a secretária para um curso, e ela voltou igual." — Claro */
export function S28CursoIgual() {
  const { title, lead, cards, partners } = CURSO_IGUAL

  return (
    <Slide surface="light">
      <SlideHeader title={title} lead={lead} />

      <div className="mt-heading grid grid-cols-4 gap-grid">
        {cards.map((c, i) => (
          <Rise key={c.title} d={i} base={0.7} className="flex">
            <Card dense variant={'focus' in c ? 'focus' : 'default'} className="flex-1 gap-4">
              <IconBadge icon={ICONS[i]} />
              <CardTitle>{c.title}</CardTitle>
              <CardBody text={c.body} className="text-body-sm" />
            </Card>
          </Rise>
        ))}
      </div>

      <Rise base={1.4} className="mt-auto">
        <Callout text={partners} />
      </Rise>
    </Slide>
  )
}
