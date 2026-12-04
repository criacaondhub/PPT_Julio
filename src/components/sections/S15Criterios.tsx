import { TbCoin, TbMessages, TbRoute, TbStethoscope, TbUsers, TbWallet } from 'react-icons/tb'
import { Card, CardBody, CardTitle, IconBadge } from '@/components/ui/Card'
import { PhotoSeal } from '@/components/ui/Extras'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { CRITERIOS } from '@/config/content'

const ICONS = [TbCoin, TbStethoscope, TbMessages, TbWallet, TbUsers, TbRoute]

/** 15 · O que a secretária precisa descobrir antes da consulta — Claro · selo "Pode tirar foto" */
export function S15Criterios() {
  const { eyebrow, title, cards } = CRITERIOS

  return (
    <Slide surface="light">
      <PhotoSeal />
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mt-8 grid grid-cols-3 gap-grid">
        {cards.map((c, i) => (
          <Rise key={c.title} d={i % 3} base={0.6 + Math.floor(i / 3) * 0.3} className="flex">
            <Card dense className="flex-1 gap-4">
              <div className="flex items-center justify-between">
                <IconBadge icon={ICONS[i]} className="size-14" />
                <span className="font-mono text-tag font-semibold text-text-muted tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              {/* Títulos reservam duas linhas: os textos de apoio ficam alinhados na mesma altura */}
              <CardTitle className="min-h-[2.4em]">{c.title}</CardTitle>
              <CardBody text={c.body} className="text-body-sm" />
            </Card>
          </Rise>
        ))}
      </div>
    </Slide>
  )
}
