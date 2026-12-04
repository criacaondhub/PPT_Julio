import { Card, CardBody, CardTitle } from '@/components/ui/Card'
import { SurfaceContext } from '@/components/ui/deck-context'
import { Callout } from '@/components/ui/Extras'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { VOU_PENSAR } from '@/config/content'

/** 22 · "Vou pensar." Pensar em quê? — Claro, com painel escuro para a objeção de preço */
export function S22VouPensar() {
  const { title, cards, panel, key } = VOU_PENSAR

  return (
    <Slide surface="light">
      <SlideHeader title={title} />

      <div className="mt-10 grid grid-cols-[1.15fr_1fr] gap-grid">
        <div className="grid grid-cols-2 gap-5">
          {cards.map((c, i) => (
            <Rise key={c.title} d={Math.floor(i / 2)} base={0.5} className="flex">
              <Card dense className="flex-1 gap-3">
                <CardTitle>{c.title}</CardTitle>
                <CardBody text={c.body} className="text-body-sm" />
              </Card>
            </Rise>
          ))}
        </div>

        {/* Painel escuro: os componentes internos leem a superfície "dark" */}
        <SurfaceContext.Provider value="dark">
          <Rise base={0.85} className="flex flex-col gap-4 rounded-card bg-text p-card-dense text-on-dark shadow-card-dark">
            <h3 className="text-h3 text-accent-on-dark">{panel.title}</h3>
            <p className="text-h3 font-semibold text-on-dark">{panel.quote}</p>
            <ol className="mt-1 flex flex-col gap-3">
              {panel.steps.map((s, i) => (
                <li key={s} className="flex gap-4 text-body-sm text-on-dark/70">
                  <span className="font-mono font-semibold text-accent-on-dark tabular-nums">{i + 1}.</span>
                  <span>
                    <RichText text={s} />
                  </span>
                </li>
              ))}
            </ol>
          </Rise>
        </SurfaceContext.Provider>
      </div>

      <Rise base={1.2} className="mt-auto">
        <Callout text={key} />
      </Rise>
    </Slide>
  )
}
