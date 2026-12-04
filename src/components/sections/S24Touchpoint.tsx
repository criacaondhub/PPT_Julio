import { TbBrandWhatsapp, TbMail, TbMessage, TbMicrophone, TbPhone, TbX } from 'react-icons/tb'
import { Card, CardBody, CardTitle, Tag } from '@/components/ui/Card'
import { Source } from '@/components/ui/Extras'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { TOUCHPOINT } from '@/config/content'

/** Três mensagens no mesmo canal, e desiste. */
function SameChannel() {
  return (
    <div className="flex items-center gap-3" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span key={i} className="grid size-14 place-items-center rounded-card-inner bg-no/10 text-no">
          <TbMessage className="size-7" />
        </span>
      ))}
      <TbX className="ml-2 size-9 text-no" />
    </div>
  )
}

/** Canais diferentes: mensagem, ligação, áudio, e-mail. */
function ManyChannels() {
  const icons = [TbBrandWhatsapp, TbPhone, TbMicrophone, TbMail]
  return (
    <div className="flex items-center gap-3" aria-hidden>
      {icons.map((Icon, i) => (
        <span key={i} className="grid size-14 place-items-center rounded-card-inner bg-accent-soft text-accent">
          <Icon className="size-7" />
        </span>
      ))}
    </div>
  )
}

/** 24 · Touchpoint não é mensagem — Claro */
export function S24Touchpoint() {
  const { eyebrow, title, cards, lead, source } = TOUCHPOINT

  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mt-heading grid grid-cols-2 gap-grid">
        {cards.map((c, i) => {
          const alert = c.variant === 'alert'
          return (
            <Rise key={c.tag} d={i} base={0.6} className="flex">
              <Card variant={c.variant} className="flex-1 gap-5">
                <Tag variant={alert ? 'no' : 'accent'}>{c.tag}</Tag>
                {alert ? <SameChannel /> : <ManyChannels />}
                <CardTitle>{c.title}</CardTitle>
                <CardBody text={c.body} />
              </Card>
            </Rise>
          )
        })}
      </div>

      <Rise base={1.1} className="mt-10 text-lead text-text-body">
        <p>
          <RichText text={lead} />
        </p>
      </Rise>

      <Source text={source} />
    </Slide>
  )
}
