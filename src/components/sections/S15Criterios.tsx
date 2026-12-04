import { TbCoin, TbMessages, TbRoute, TbStethoscope, TbUsers, TbWallet } from 'react-icons/tb'
import { Card, CardBody, CardTitle, IconBadge } from '@/components/ui/Card'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { CRITERIOS } from '@/config/content'

const ICONS = [TbCoin, TbStethoscope, TbMessages, TbWallet, TbUsers, TbRoute]

/** 15 · O que a secretária precisa descobrir antes da consulta — Claro */
export function S15Criterios() {
  const { eyebrow, title, cards } = CRITERIOS

  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mt-heading grid grid-cols-3 gap-grid">
        {cards.map((c, i) => (
          <Rise key={c.title} d={Math.floor(i / 2)} base={0.6} className="flex">
            <Card dense className="flex-1 flex-row items-start gap-5">
              <IconBadge icon={ICONS[i]} />
              <div className="flex flex-col gap-2">
                <CardTitle>{c.title}</CardTitle>
                <CardBody text={c.body} className="text-body-sm" />
              </div>
            </Card>
          </Rise>
        ))}
      </div>
    </Slide>
  )
}
