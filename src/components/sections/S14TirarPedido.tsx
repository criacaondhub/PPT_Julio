import { RevealHeadline } from '@/components/ui/RevealHeadline'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { Eyebrow } from '@/components/ui/SlideHeader'
import { TIRAR_PEDIDO } from '@/config/content'
import { toParts } from '@/lib/headline'

/** 14 · Secretária sem treinamento não vende. TIRA PEDIDO. — Claro (frase de impacto, centralizada) */
export function S14TirarPedido() {
  const { eyebrow, line1, line2, lead } = TIRAR_PEDIDO

  return (
    <Slide surface="light">
      <div className="my-auto text-center">
        <Rise base={0.1}>
          <Eyebrow centered>{eyebrow}</Eyebrow>
        </Rise>

        <RevealHeadline as="h2" parts={toParts(line1)} className="mt-8 text-h2 text-text" delay={0.2} gap={0.05} />
        {/* Caixa alta por estilo (o texto no content.ts continua como no roteiro) */}
        <RevealHeadline
          as="p"
          parts={[{ text: line2, highlight: true }]}
          className="mt-3 text-display font-semibold tracking-[-0.02em] uppercase"
          highlightClassName="text-accent"
          delay={0.75}
        />

        <Rise base={1.6} className="mt-12 text-lead text-text-body">
          <p>
            <RichText text={lead} />
          </p>
        </Rise>
      </div>
    </Slide>
  )
}
