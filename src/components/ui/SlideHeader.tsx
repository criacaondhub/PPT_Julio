import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { toParts } from '@/lib/headline'
import { RevealHeadline } from './RevealHeadline'
import { RichText } from './RichText'
import { Rise } from './Rise'
import { useTone } from './tone'

/**
 * Linha acima do título: traço curto + rótulo em caixa alta, na cor de destaque.
 * `centered`: traço dos dois lados, para composições centralizadas.
 */
export function Eyebrow({ children, className, centered }: { children: ReactNode; className?: string; centered?: boolean }) {
  const t = useTone()
  return (
    <p
      className={cn(
        'flex items-center gap-4 text-label font-semibold uppercase',
        centered && 'justify-center',
        t.accent,
        className,
      )}
    >
      <span className="h-[3px] w-10 rounded-pill bg-current" aria-hidden />
      {children}
      {centered && <span className="h-[3px] w-10 rounded-pill bg-current" aria-hidden />}
    </p>
  )
}

const TITLE_SIZE = {
  h1: 'text-h1',
  h2: 'text-h2',
  'h2-sm': 'text-h2-sm',
} as const

interface SlideHeaderProps {
  eyebrow?: string
  /** Aceita ==destaque== e \n */
  title: string
  /** Aceita **negrito**, ==destaque== e \n */
  lead?: string
  size?: keyof typeof TITLE_SIZE
  /** Deixa espaço para o selo "Pode tirar foto" à direita */
  narrow?: boolean
  className?: string
}

/** Bloco de título padrão: eyebrow → título (revelado por palavra) → lead. */
export function SlideHeader({ eyebrow, title, lead, size = 'h2', narrow, className }: SlideHeaderProps) {
  const t = useTone()
  return (
    <header className={cn('flex flex-col', narrow && 'max-w-[1180px]', className)}>
      {eyebrow && (
        <Rise base={0.1} className="mb-6">
          <Eyebrow>{eyebrow}</Eyebrow>
        </Rise>
      )}
      <RevealHeadline
        parts={toParts(title)}
        className={cn(TITLE_SIZE[size], t.title)}
        highlightClassName={t.accent}
        delay={0.15}
        gap={0.045}
      />
      {lead && (
        <Rise base={0.55} className={cn('mt-8 text-lead', t.body)}>
          <p>
            <RichText text={lead} />
          </p>
        </Rise>
      )}
    </header>
  )
}
