import { animate, motion, useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { useSurface, useVisible } from './deck-context'
import { RichText } from './RichText'
import { Rise } from './Rise'
import { useTone } from './tone'

/* ── Contagem animada ─────────────────────────────────────── */

interface ParsedNumber {
  n: number
  format: (v: number) => string
}

/** Lê "R$ 4.500", "87%", "21×", "+46%", "~30", "8 anos"… (formato pt-BR). */
function parseValue(value: string): ParsedNumber | null {
  const m = value.match(/^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?(\D*)$/)
  if (!m) return null
  const [, prefix, int, dec = '', suffix] = m
  const decimals = dec ? dec.length - 1 : 0
  const n = Number(int.replaceAll('.', '')) + (dec ? Number(`0.${dec.slice(1)}`) : 0)
  const fmt = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return { n, format: (v) => `${prefix}${fmt.format(v)}${suffix}` }
}

/**
 * Número que conta de 0 até o valor ao aparecer (e ao ser revelado num Fragment).
 * A largura final é reservada para nada ao redor se mover durante a contagem.
 */
export function CountUp({ value, delay = 0, duration = 1.4 }: { value: string; delay?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useVisible()
  const reduce = useReducedMotion()
  const parsed = useMemo(() => parseValue(value), [value])

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !parsed) return
    if (reduce) {
      el.textContent = value
      return
    }
    el.textContent = parsed.format(0)
    if (!visible) return
    const controls = animate(0, parsed.n, {
      duration,
      delay,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = parsed.format(v)
      },
      onComplete: () => {
        el.textContent = value
      },
    })
    return () => controls.stop()
  }, [visible, parsed, value, delay, duration, reduce])

  return (
    <span className="relative inline-block tabular-nums">
      <span className="invisible">{value}</span>
      <span ref={ref} className="absolute inset-0" aria-hidden>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}

/* ── Barra de porcentagem ─────────────────────────────────── */

export function PercentBar({ pct, delay = 0 }: { pct: number | null; delay?: number }) {
  const t = useTone()
  const surface = useSurface()
  const visible = useVisible()
  return (
    <div className={cn('relative h-2.5 w-full overflow-hidden rounded-pill', t.track)} aria-hidden>
      {pct !== null && (
        <motion.div
          className={cn(
            'absolute inset-y-0 left-0 overflow-hidden rounded-pill',
            surface === 'light' ? 'bg-(image:--gradient-accent-btn)' : 'bg-accent-on-dark',
          )}
          initial={{ width: 0 }}
          animate={{ width: visible ? `${pct}%` : 0 }}
          transition={{ duration: 1.4, ease: EASE, delay }}
        >
          <span className="absolute inset-y-0 w-[40%] animate-shine bg-(image:--gradient-shine)" />
        </motion.div>
      )}
    </div>
  )
}

/* ── Estatística ──────────────────────────────────────────── */

interface StatProps {
  value: string
  /** Aceita **negrito** */
  text: string
  /** Posição na fila de entrada */
  d?: number
  /** Mostra barra de porcentagem quando o valor termina em % (padrão: sim) */
  bar?: boolean
}

export function Stat({ value, text, d = 0, bar = true }: StatProps) {
  const t = useTone()
  const pct = bar && value.endsWith('%') ? Number.parseFloat(value.replace(',', '.')) : null
  const delay = 0.5 + d * 0.15
  return (
    <Rise d={d} base={0.5} className="flex flex-1 flex-col gap-6">
      <p className={cn('text-display font-semibold', t.accent)}>
        <CountUp value={value} delay={delay} />
      </p>
      <PercentBar pct={pct} delay={delay} />
      <p className={cn('text-body text-balance', t.body)}>
        <RichText text={text} />
      </p>
    </Rise>
  )
}

/* ── Equação (contas) ─────────────────────────────────────── */

interface TermProps {
  value: string
  label: string
  /** Destaque: cor accent */
  emphasis?: boolean
  /** Tamanho do número */
  size?: 'h2' | 'h1'
  /** Conta de 0 até o valor */
  count?: boolean
}

export function Term({ value, label, emphasis, size = 'h2', count = true }: TermProps) {
  const t = useTone()
  return (
    <div className="flex flex-col gap-2">
      <p
        className={cn(
          'font-semibold whitespace-nowrap',
          size === 'h1' ? 'text-h1' : 'text-h2',
          emphasis ? t.accent : t.title,
        )}
      >
        {count ? <CountUp value={value} duration={1} /> : value}
      </p>
      <p className={cn('text-body-sm', t.body)}>{label}</p>
    </div>
  )
}

export function Op({ children }: { children: ReactNode }) {
  const t = useTone()
  return (
    <p className={cn('pb-10 text-h2 font-light', t.muted)} aria-hidden>
      {children}
    </p>
  )
}
