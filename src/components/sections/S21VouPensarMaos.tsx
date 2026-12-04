import { TbHandStop } from 'react-icons/tb'
import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { Fragment } from '@/components/ui/Fragment'
import { RevealHeadline } from '@/components/ui/RevealHeadline'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { Eyebrow } from '@/components/ui/SlideHeader'
import { VOU_PENSAR_MAOS } from '@/config/content'

/** 21 · Quem ouviu "vou pensar"? — Escuro · 1 clique (segunda dinâmica das mãos) */
export function S21VouPensarMaos() {
  const { eyebrow, first, second } = VOU_PENSAR_MAOS

  return (
    <Slide
      surface="dark"
      backdrop={
        <>
          <AuroraBackdrop anchor="center" />
          <TbHandStop
            className="pointer-events-none absolute -right-24 -bottom-24 size-[640px] -rotate-12 text-on-dark/5"
            aria-hidden
          />
        </>
      }
    >
      <div className="flex-1" />
      <Rise base={0.1}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Rise>
      <RevealHeadline parts={[{ text: first }]} className="mt-8 max-w-[1400px] text-h1 text-on-dark" delay={0.2} />
      <Fragment at={1} className="mt-10">
        <p className="max-w-[1400px] text-h1 font-semibold text-accent-on-dark">{second}</p>
      </Fragment>
      <div className="flex-1" />
    </Slide>
  )
}
