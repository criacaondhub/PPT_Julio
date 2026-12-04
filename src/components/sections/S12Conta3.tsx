import { Stat } from '@/components/ui/Numbers'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { CONTA_3 } from '@/config/content'

/** 12 · Reativar a base é vender sem comprar lead novo — Claro */
export function S12Conta3() {
  const { eyebrow, title, stats, leads } = CONTA_3

  return (
    <Slide surface="light">
      {/* Bloco único centralizado: título → números → conclusão, com respiros iguais */}
      <div className="my-auto">
        <SlideHeader eyebrow={eyebrow} title={title} />

        <div className="mt-16 flex gap-16">
          {stats.map((s, i) => (
            // Percentual sobre os 900 contatos parados — sem barra de progresso
            <Stat key={s.value} value={s.value} text={s.text} d={i} bar={false} />
          ))}
        </div>

        <Rise base={1.1} className="mt-16 flex flex-col gap-2 border-l-4 border-accent pl-8 text-lead">
          <p className="text-text-body">
            <RichText text={leads[0]} />
          </p>
          <p className="font-semibold text-text">{leads[1]}</p>
        </Rise>
      </div>
    </Slide>
  )
}
