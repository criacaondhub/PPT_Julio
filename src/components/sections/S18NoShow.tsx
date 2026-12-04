import { TbBellRinging, TbCoin, TbUserShield } from 'react-icons/tb'
import { CalcBoard } from '@/components/ui/CalcBoard'
import { Card, CardBody, CardTitle, IconBadge } from '@/components/ui/Card'
import { Fragment } from '@/components/ui/Fragment'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { NO_SHOW } from '@/config/content'

const ICONS = [TbBellRinging, TbCoin, TbUserShield]

/** 18 · Quanto custa o paciente que não aparece? — Claro · container largo · 2 cliques */
export function S18NoShow() {
  const { eyebrow, title, row1, row2, cards } = NO_SHOW

  // Linha 1 visível desde o início; linha 2 inteira entra no 1º clique (como no roteiro).
  const rows = [row1, row2.map((item) => ({ ...item, at: 1 }))]

  return (
    <Slide surface="light" wide>
      <div className="my-auto">
        <SlideHeader eyebrow={eyebrow} title={title} />

        <Rise base={0.4} className="mt-12">
          <CalcBoard rows={rows} />
        </Rise>

        <Fragment at={2} className="mt-10 grid grid-cols-3 gap-grid">
          {cards.map((c, i) => (
            <Card key={c.title} variant={'focus' in c ? 'focus' : 'default'} dense className="flex-row items-start gap-5">
              <IconBadge icon={ICONS[i]} />
              <div className="flex flex-col gap-2">
                <CardTitle>{c.title}</CardTitle>
                <CardBody text={c.body} className="text-body-sm" />
              </div>
            </Card>
          ))}
        </Fragment>
      </div>
    </Slide>
  )
}
