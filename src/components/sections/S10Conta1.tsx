import { useDeck } from '@/components/ui/deck-context'
import { Fragment } from '@/components/ui/Fragment'
import { Op, Term } from '@/components/ui/Numbers'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { Eyebrow } from '@/components/ui/SlideHeader'
import { CONTA_1 } from '@/config/content'
import { cn } from '@/lib/utils'

type Row = (typeof CONTA_1)['rows'][number]
type Item = Row[number]
type ValueItem = Extract<Item, { value: string }>
type OpItem = Extract<Item, { op: string }>

const isValue = (i: Item): i is ValueItem => 'value' in i
const isOp = (i: Item): i is OpItem => 'op' in i

/**
 * Colunas fixas: nº da linha · termo A · sinal · termo B · sinal · resultado.
 * Assim sinais e resultados ficam alinhados verticalmente entre as três contas.
 */
const ROW_GRID = 'grid grid-cols-[72px_1fr_56px_1fr_56px_1.5fr] items-end gap-x-6'

function ValueCell({ item, big }: { item?: ValueItem; big?: boolean }) {
  if (!item) return <div />
  return (
    <Fragment at={item.at}>
      <Term value={item.value} label={item.label} emphasis={'emphasis' in item && item.emphasis} size={big ? 'h1' : 'h2'} />
    </Fragment>
  )
}

function OpCell({ item }: { item?: OpItem }) {
  if (!item) return <div />
  return (
    <Fragment at={item.at} className="text-center">
      <Op>{item.op}</Op>
    </Fragment>
  )
}

function CalcRow({ row, index, final }: { row: Row; index: number; final: boolean }) {
  const { step } = useDeck()
  const values = row.filter(isValue)
  const ops = row.filter(isOp)

  // Conta de 3 termos (A op B = R) ou de 2 termos (A = R, ocupando as primeiras colunas, sem vão no meio).
  const [a, b, result] = values.length === 3 ? values : [values[0], values[1], undefined]
  const [op1, op2] = values.length === 3 ? ops : [ops[0], undefined]
  const active = step >= values[0].at

  return (
    <div
      className={cn(
        ROW_GRID,
        'relative px-10 py-6',
        index > 0 && 'border-t border-border',
        final && 'bg-accent-soft',
      )}
    >
      {final && <span className="absolute inset-y-0 left-0 w-1.5 bg-accent" aria-hidden />}

      <span
        className={cn(
          'grid size-12 place-items-center self-center rounded-pill border-2 font-mono text-tag font-semibold tabular-nums transition-colors duration-500',
          active
            ? final
              ? 'border-accent bg-accent text-on-dark'
              : 'border-accent text-accent'
            : 'border-text/15 text-text-muted',
        )}
        aria-hidden
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <ValueCell item={a} />
      <OpCell item={op1} />
      <ValueCell item={b} />
      <OpCell item={op2} />
      <ValueCell item={result} big={final} />
    </div>
  )
}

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

        {/* Quadro de cálculo: uma conta por linha, a última em destaque */}
        <Rise base={0.3} className="mt-12 overflow-hidden rounded-card border border-border bg-background shadow-card">
          {rows.map((row, r) => (
            <CalcRow key={r} row={row} index={r} final={r === rows.length - 1} />
          ))}
        </Rise>
      </div>
    </Slide>
  )
}
