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
      <div className="my-auto">
        <Rise base={0.1}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Rise>

        {/* Dois números lado a lado, cada um com o seu rótulo embaixo, separados por uma divisória */}
        <div className="mt-12 flex divide-x divide-on-dark/25">
          {lines.map((l, i) => (
            <Rise key={l.value} d={i * 2} base={0.3} className={i === 0 ? 'pr-20' : 'pl-20'}>
              <p className="text-display font-semibold whitespace-nowrap text-on-dark">
                <CountUp value={l.value} delay={0.4 + i * 0.3} duration={1.6} />
              </p>
              <p className="mt-4 text-h2-sm font-semibold text-on-dark/85">{l.text.trim()}</p>
            </Rise>
          ))}
        </div>

        <Rise base={1.3} className="mt-20 max-w-[1240px] border-l-4 border-on-dark/40 pl-8 text-lead text-on-dark/85">
          <p>
            <RichText text={lead} />
          </p>
        </Rise>
      </div>
    </Slide>
  )
}
