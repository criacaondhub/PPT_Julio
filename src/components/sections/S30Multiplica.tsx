import { TbChevronRight } from 'react-icons/tb'
import { Card, CardTitle } from '@/components/ui/Card'
import { Fragment } from '@/components/ui/Fragment'
import { CountUp, Op, Term } from '@/components/ui/Numbers'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { MULTIPLICA } from '@/config/content'

/** 30 · Melhore 10% em cada etapa — Claro · 1 clique (a conta que dá +46%) */
export function S30Multiplica() {
  const { eyebrow, title, steps, product, result } = MULTIPLICA

  return (
    <Slide surface="light">
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mt-heading flex items-stretch gap-2">
        {steps.map((s, i) => (
          <div key={s.title} className="contents">
            {i > 0 && (
              <Rise d={i} base={0.55} className="flex items-center text-text-muted">
                <TbChevronRight className="size-8" aria-hidden />
              </Rise>
            )}
            <Rise d={i} base={0.5} className="flex flex-1">
              <Card dense className="flex-1 justify-between gap-6">
                <CardTitle>{s.title}</CardTitle>
                <p className="text-h2-sm font-semibold text-accent">
                  <CountUp value={s.gain} delay={0.7 + i * 0.15} />
                </p>
              </Card>
            </Rise>
          </div>
        ))}
      </div>

      <Fragment at={1} className="mt-auto flex items-end gap-9 rounded-card border border-accent/30 bg-accent-soft px-12 py-10">
        <Term value={product.value} label={product.label} count={false} />
        <Op>=</Op>
        <Term value={result.value} label={result.label} emphasis size="h1" />
      </Fragment>
    </Slide>
  )
}
