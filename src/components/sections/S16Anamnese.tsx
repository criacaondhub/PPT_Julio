import { PhotoSeal } from '@/components/ui/Extras'
import { LetterCards } from '@/components/ui/LetterCards'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { ANAMNESE } from '@/config/content'

/** 16 · SPIN: a anamnese da venda — Claro (as quatro letras com o mesmo peso) · selo "Pode tirar foto" */
export function S16Anamnese() {
  const { title, lead, letters } = ANAMNESE

  return (
    <Slide surface="light">
      <PhotoSeal />
      <SlideHeader title={title} lead={lead} />
      <div className="mt-heading">
        <LetterCards letters={letters} />
      </div>
    </Slide>
  )
}
