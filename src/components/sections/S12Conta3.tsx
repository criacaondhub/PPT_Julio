import { Stat } from '@/components/ui/Numbers'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { CONTA_3 } from '@/config/content'

/** 12 · Reativar a base é vender sem comprar lead novo — Claro */
export function S12Conta3() {
  const { eyebrow, title, stats, leads } = CONTA_3

  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mt-heading flex gap-16">
        {stats.map((s, i) => (
          // Percentual sobre os 900 contatos parados — sem barra de progresso
          <Stat key={s.value} value={s.value} text={s.text} d={i} bar={false} />
        ))}
      </div>

      <div className="flex-1" />

      <Rise base={1.1} className="flex flex-col gap-2 text-lead">
        <p className="text-text-body">{leads[0]}</p>
        <p className="font-semibold text-text">{leads[1]}</p>
      </Rise>
    </Slide>
  )
}
