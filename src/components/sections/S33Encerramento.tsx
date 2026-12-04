import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { RevealHeadline } from '@/components/ui/RevealHeadline'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { ENCERRAMENTO } from '@/config/content'

/** 32 · Mensagem de fechamento — Escuro (sem cards nem rodapé: a frase final é o destaque) */
export function S33Encerramento() {
  const { intro, line, statement, thanks } = ENCERRAMENTO

  return (
    <Slide surface="dark" backdrop={<AuroraBackdrop anchor="bottom-right" />}>
      <div className="my-auto">
        <Rise base={0.2} className="text-lead text-on-dark/70">
          <p>{intro}</p>
        </Rise>

        <RevealHeadline
          as="p"
          parts={[{ text: line }]}
          className="mt-4 text-h2 font-semibold text-on-dark"
          delay={0.5}
        />

        {/* Frase final: maior, em azul e sublinhada, como o destaque da capa */}
        <RevealHeadline
          as="p"
          parts={statement}
          className="mt-16 text-h1 font-semibold text-on-dark"
          highlightClassName="text-accent-on-dark"
          underline
          delay={1.4}
          gap={0.07}
        />

        <Rise base={3.2} className="mt-20 flex items-center gap-6">
          <span className="h-px w-16 bg-accent-on-dark" aria-hidden />
          <p className="text-h2-sm font-semibold text-on-dark">{thanks}</p>
        </Rise>
      </div>
    </Slide>
  )
}
