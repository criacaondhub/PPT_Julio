import { CalcBoard } from '@/components/ui/CalcBoard'
import { Fragment } from '@/components/ui/Fragment'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { Eyebrow } from '@/components/ui/SlideHeader'
import { CONTA_1 } from '@/config/content'

/** 10 · Vamos fazer uma conta — Claro · container largo · 9 cliques (um número por clique) */
export function S10Conta1() {
  const { kicker, title, rows } = CONTA_1

  return (
    <Slide surface="light" wide>
      <div className="my-auto">
        <Rise base={0.1}>
          <Eyebrow>{kicker}</Eyebrow>
        </Rise>

        <Fragment at={1} className="mt-6">
          <h2 className="text-h2 text-text">
            <RichText text={title} />
          </h2>
        </Fragment>

        <Rise base={0.3} className="mt-12">
          <CalcBoard rows={rows} />
        </Rise>
      </div>
    </Slide>
  )
}
