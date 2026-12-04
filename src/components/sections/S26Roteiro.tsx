import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { PhotoSeal } from '@/components/ui/Extras'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { ROTEIRO } from '@/config/content'

/** 26 · Roteiro de ligação: depois do "alô" — Escuro · selo "Pode tirar foto" */
export function S26Roteiro() {
  const { title, steps } = ROTEIRO

  return (
    <Slide surface="dark" backdrop={<AuroraBackdrop anchor="bottom-right" />}>
      <PhotoSeal />
      <SlideHeader title={title} narrow />

      <div className="mt-[88px] flex flex-col" role="list">
        {steps.map((s, i) => (
          <Rise
            key={s.title}
            d={i}
            base={0.5}
            className="grid grid-cols-[72px_260px_1fr] items-baseline gap-6 border-b border-on-dark/15 py-4 last:border-b-0"
          >
            <div className="contents" role="listitem">
              <span className="font-mono text-h3 font-semibold text-accent-on-dark tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-body font-semibold text-on-dark">{s.title}</span>
              <span className="text-body-sm text-on-dark/70">
                <RichText text={s.text} />
              </span>
            </div>
          </Rise>
        ))}
      </div>
    </Slide>
  )
}
