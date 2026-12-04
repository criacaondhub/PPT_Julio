import { TbChevronRight, TbDroplet } from 'react-icons/tb'
import { Card, CardBody, CardTitle } from '@/components/ui/Card'
import { Avatar, Source } from '@/components/ui/Extras'
import { Fragment } from '@/components/ui/Fragment'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { PROCESSO } from '@/config/content'
import { cn } from '@/lib/utils'

/** 09 · Onde o seu paciente está parando? — Claro · container largo · 3 cliques */
export function S09Processo() {
  const { eyebrow, title, flow, daniPhoto, daniName, leakLabel, leaks, source } = PROCESSO

  return (
    <Slide surface="light" wide>
      <SlideHeader eyebrow={eyebrow} title={title} />

      <div className="mt-12 flex items-stretch gap-2">
        {flow.map((step, i) => {
          const marketing = 'marketing' in step
          return (
            <div key={step.title} className="contents">
              {i > 0 && (
                <Rise d={i} base={0.45} className="flex items-center text-text-muted">
                  <TbChevronRight className="size-8" aria-hidden />
                </Rise>
              )}
              <Rise d={i} base={0.4} className="flex flex-1">
                <div
                  className={cn(
                    'flex flex-1 flex-col gap-3 rounded-card p-card-dense',
                    marketing
                      ? 'border-2 border-dashed border-text/20 bg-transparent'
                      : 'border border-border bg-surface-soft shadow-card',
                  )}
                >
                  <h3 className="text-h3 text-text">{step.title}</h3>
                  <p className="text-body-sm text-text-body">
                    <RichText text={step.body} />
                  </p>
                  {marketing && <Avatar src={daniPhoto} alt={daniName} size={48} className="mt-auto" />}
                </div>
              </Rise>
            </div>
          )
        })}
      </div>

      <Rise base={1.3} className="mt-12 flex items-center gap-3 text-h3 font-semibold text-no">
        <TbDroplet className="size-9" aria-hidden />
        <p>{leakLabel}</p>
      </Rise>

      <div className="mt-6 grid grid-cols-3 gap-grid">
        {leaks.map((leak, i) => (
          <Fragment key={leak.title} at={i + 1} className="flex">
            <Card variant="alert" className="flex-1">
              <CardTitle>{leak.title}</CardTitle>
              <CardBody text={leak.body} />
            </Card>
          </Fragment>
        ))}
      </div>

      <Source text={source} />
    </Slide>
  )
}
