import { LetterCards } from '@/components/ui/LetterCards'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { ANAMNESE } from '@/config/content'

/** 16 · SPIN: a anamnese da venda — Claro. Destaque na Implicação, "a pergunta que gera urgência" (notas). */
export function S16Anamnese() {
  const { title, lead, letters } = ANAMNESE

  return (
    <Slide surface="light">
      <SlideHeader title={title} lead={lead} />
      <div className="mt-heading">
        <LetterCards letters={letters} focus="Implicação" />
      </div>
    </Slide>
  )
}
