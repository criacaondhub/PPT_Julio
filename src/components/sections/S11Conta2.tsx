import { CountUp } from '@/components/ui/Numbers'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { Eyebrow } from '@/components/ui/SlideHeader'
import { CONTA_2 } from '@/config/content'

/** 11 · Em 10 meses — Acento (o único slide azul: o número que dói) */
export function S11Conta2() {
  const { eyebrow, lines, lead } = CONTA_2

  return (
    <Slide surface="accent">
      <div className="flex-1" />
      <Rise base={0.1}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Rise>

      <div className="mt-8 flex flex-col gap-2">
        {lines.map((l, i) => (
          <Rise key={l.value} d={i * 2} base={0.3}>
            <p className="flex items-baseline gap-2 font-semibold text-on-dark">
              <span className="text-display">
                <CountUp value={l.value} delay={0.4 + i * 0.3} duration={1.6} />
              </span>
              <span className="text-h2 text-on-dark/85">{l.text}</span>
            </p>
          </Rise>
        ))}
      </div>

      <Rise base={1.3} className="mt-12 max-w-[1240px] border-l-4 border-on-dark/40 pl-8 text-lead text-on-dark/85">
        <p>
          <RichText text={lead} />
        </p>
      </Rise>
      <div className="flex-1" />
    </Slide>
  )
}
