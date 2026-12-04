import { Fragment } from '@/components/ui/Fragment'
import { Op, Term } from '@/components/ui/Numbers'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { CONTA_1 } from '@/config/content'

/** 10 · Vamos fazer uma conta — Claro · 9 cliques (um número por clique) */
export function S10Conta1() {
  const { kicker, title, rows } = CONTA_1
  const lastRow = rows.length - 1

  return (
    <Slide surface="light">
      <Rise base={0.1}>
        <p className="text-h3 font-semibold text-accent">{kicker}</p>
      </Rise>

      <Fragment at={1} className="mt-4">
        <h2 className="text-h2 text-text">
          <RichText text={title} />
        </h2>
      </Fragment>

      <div className="mt-14 flex flex-col gap-10">
        {rows.map((row, r) => (
          <div key={r} className="flex items-end gap-9">
            {row.map((item, i) =>
              'op' in item ? (
                <Fragment key={i} at={item.at}>
                  <Op>{item.op}</Op>
                </Fragment>
              ) : (
                <Fragment key={i} at={item.at}>
                  <Term
                    value={item.value}
                    label={item.label}
                    emphasis={'emphasis' in item && item.emphasis}
                    size={r === lastRow && i === row.length - 1 ? 'h1' : 'h2'}
                  />
                </Fragment>
              ),
            )}
          </div>
        ))}
      </div>
    </Slide>
  )
}
