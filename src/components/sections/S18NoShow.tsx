import { TbBellRinging, TbCoin, TbUserShield } from 'react-icons/tb'
import { Card, CardBody, CardTitle, IconBadge } from '@/components/ui/Card'
import { Fragment } from '@/components/ui/Fragment'
import { Op, Term } from '@/components/ui/Numbers'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { NO_SHOW } from '@/config/content'

type EqItem = { value: string; label: string; emphasis?: boolean } | { op: string }

function EqRow({ row }: { row: readonly EqItem[] }) {
  return (
    <div className="flex items-end gap-9">
      {row.map((item, i) =>
        'op' in item ? (
          <Op key={i}>{item.op}</Op>
        ) : (
          <Term key={i} value={item.value} label={item.label} emphasis={item.emphasis} />
        ),
      )}
    </div>
  )
}

const ICONS = [TbBellRinging, TbCoin, TbUserShield]

/** 18 · Quanto custa o paciente que não aparece? — Claro · 2 cliques */
export function S18NoShow() {
  const { eyebrow, title, row1, row2, cards } = NO_SHOW

  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />

      {/* Bloco de conteúdo centralizado no espaço restante, com ritmo fixo entre conta e cards */}
      <div className="my-auto flex flex-col gap-16">
        <div className="flex flex-col gap-10">
          <Rise base={0.6}>
            <EqRow row={row1} />
          </Rise>
          <Fragment at={1}>
            <EqRow row={row2} />
          </Fragment>
        </div>

        <Fragment at={2} className="grid grid-cols-3 gap-grid">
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
