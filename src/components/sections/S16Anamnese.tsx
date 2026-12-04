import { LetterCards } from '@/components/ui/LetterCards'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { ANAMNESE } from '@/config/content'

/** 16 · SPIN: a anamnese da venda — Claro (as quatro letras com o mesmo peso) */
export function S16Anamnese() {
  const { title, lead, letters } = ANAMNESE

  return (
    <Slide surface="light">
      <SlideHeader title={title} lead={lead} />
      <div className="mt-heading">
        <LetterCards letters={letters} />
      </div>
    </Slide>
  )
}
