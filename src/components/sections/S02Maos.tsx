import { TbHandStop } from 'react-icons/tb'
import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { useDeck } from '@/components/ui/deck-context'
import { Fragment } from '@/components/ui/Fragment'
import { RichText } from '@/components/ui/RichText'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { MAOS } from '@/config/content'
import { cn } from '@/lib/utils'

/** 02 · Dinâmica das mãos — Escuro · 5 cliques (4 perguntas + frase final) */
export function S02Maos() {
  const { step } = useDeck()
  const { title, questions, final } = MAOS

  return (
    <Slide surface="dark" backdrop={<AuroraBackdrop anchor="top-right" />}>
      {/* Bloco único centralizado: título → perguntas → frase final, com respiros fixos */}
      <div className="my-auto">
        <SlideHeader title={title} />

        <div className="mt-heading flex flex-col gap-6">
          {questions.map((q, i) => {
            const at = i + 1
            return (
              <Fragment key={q} at={at}>
                {/* Pergunta anterior perde força quando a próxima aparece */}
                <div
                  className={cn(
                    'flex items-baseline gap-8 transition-opacity duration-500',
                    step > at ? 'opacity-50' : 'opacity-100', // 50%: números passados ainda com 3:1
                  )}
                >
                  <span className="w-16 shrink-0 font-mono text-h3 font-semibold text-accent-on-dark tabular-nums">
                    {String(at).padStart(2, '0')}
                  </span>
                  <p className="text-h3 font-medium text-on-dark">
                    <RichText text={q} />
                  </p>
                </div>
              </Fragment>
            )
          })}
        </div>

        <Fragment at={5} className="mt-16 border-t border-on-dark/15 pt-12">
          <div className="flex items-center gap-8">
            <TbHandStop className="size-[88px] shrink-0 text-accent-on-dark" aria-hidden />
            <p className="text-h2 font-semibold text-accent-on-dark">
              <RichText text={final} />
            </p>
          </div>
        </Fragment>
      </div>
    </Slide>
  )
}
