import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { useDeck } from './deck-context'
import { Fragment } from './Fragment'
import { Op, Term } from './Numbers'

export type CalcValue = { value: string; label: string; emphasis?: boolean; at?: number }
export type CalcOp = { op: string; at?: number }
export type CalcItem = CalcValue | CalcOp

const isValue = (i: CalcItem): i is CalcValue => 'value' in i
const isOp = (i: CalcItem): i is CalcOp => 'op' in i

/**
 * Colunas fixas: nº da linha · termo A · sinal · termo B · sinal · resultado.
 * Sinais e resultados ficam alinhados verticalmente entre as contas.
 */
const ROW_GRID = 'grid grid-cols-[72px_1fr_56px_1fr_56px_1.5fr] items-end gap-x-6'

/** Mostra direto (sem `at`) ou revela no clique indicado. */
function Reveal({ at, className, children }: { at?: number; className?: string; children: ReactNode }) {
  if (at === undefined) return <div className={className}>{children}</div>
  return (
    <Fragment at={at} className={className}>
      {children}
    </Fragment>
  )
}

function ValueCell({ item, big }: { item?: CalcValue; big?: boolean }) {
  if (!item) return <div />
  return (
    <Reveal at={item.at}>
      <Term value={item.value} label={item.label} emphasis={item.emphasis} size={big ? 'h1' : 'h2'} />
    </Reveal>
  )
}

function OpCell({ item }: { item?: CalcOp }) {
  if (!item) return <div />
  return (
    <Reveal at={item.at} className="text-center">
      <Op>{item.op}</Op>
    </Reveal>
  )
}

function CalcRow({ row, index, final }: { row: readonly CalcItem[]; index: number; final: boolean }) {
  const { step } = useDeck()
  const values = row.filter(isValue)
  const ops = row.filter(isOp)

  // Conta de 3 termos (A op B = R) ou de 2 termos (A = R, nas primeiras colunas, sem vão no meio).
  const [a, b, result] = values.length === 3 ? values : [values[0], values[1], undefined]
  const [op1, op2] = values.length === 3 ? ops : [ops[0], undefined]
  const active = step >= (values[0].at ?? 0)

  return (
    <div className={cn(ROW_GRID, 'relative px-10 py-6', index > 0 && 'border-t border-border', final && 'bg-accent-soft')}>
      {final && <span className="absolute inset-y-0 left-0 w-1.5 bg-accent" aria-hidden />}

      <span
        className={cn(
          'grid size-12 place-items-center self-center rounded-pill border-2 font-mono text-tag font-semibold tabular-nums transition-colors duration-500',
          active ? (final ? 'border-accent bg-accent text-on-dark' : 'border-accent text-accent') : 'border-text/15 text-text-muted',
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

/** Quadro de cálculo: uma conta por linha, numerada, com a última em destaque (slides 10 e 18). */
export function CalcBoard({ rows, className }: { rows: readonly (readonly CalcItem[])[]; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-card border border-border bg-background shadow-card', className)}>
      {rows.map((row, r) => (
        <CalcRow key={r} row={row} index={r} final={r === rows.length - 1} />
      ))}
    </div>
  )
}
