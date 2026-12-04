import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { PhotoSeal } from '@/components/ui/Extras'
import { LetterCards } from '@/components/ui/LetterCards'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { FICHA } from '@/config/content'

/** 17 · Ficha de passagem: o BANT da clínica — Escuro · selo "Pode tirar foto" */
export function S17Ficha() {
  const { title, lead, letters } = FICHA

  return (
    <Slide surface="dark" backdrop={<AuroraBackdrop anchor="bottom-left" />}>
      <PhotoSeal variant="outline" />
      <SlideHeader title={title} lead={lead} narrow />
      <div className="mt-heading">
        <LetterCards letters={letters} compact />
      </div>
    </Slide>
  )
}
