import { motion } from 'framer-motion'
import type { ElementType } from 'react'
import type { HeadlinePart } from '@/lib/headline'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Token = { space: true } | { word: string; index: number }
type Segment = { br: true } | { highlight?: boolean; tokens: Token[] }

/** Quebra as partes em palavras, numerando cada uma na ordem de leitura. */
function tokenize(parts: readonly HeadlinePart[]): { segments: Segment[]; totalWords: number } {
  let n = 0
  const segments = parts.map((part): Segment => {
    if ('br' in part) return part
    const tokens = part.text
      .split(/(\s+)/)
      .filter((t) => t !== '')
      .map((t): Token => (/^\s+$/.test(t) ? { space: true } : { word: t, index: n++ }))
    return { highlight: part.highlight, tokens }
  })
  return { segments, totalWords: n }
}

interface RevealHeadlineProps {
  parts: readonly HeadlinePart[]
  as?: ElementType
  className?: string
  highlightClassName?: string
  /** Traço animado sob o trecho em destaque (use quando o destaque ocupa uma linha própria) */
  underline?: boolean
  underlineClassName?: string
  delay?: number
  /** Intervalo entre palavras, em segundos */
  gap?: number
}

/** Título revelado palavra por palavra, de baixo para cima, com máscara. */
export function RevealHeadline({
  parts,
  as: Tag = 'h2',
  className,
  highlightClassName,
  underline,
  underlineClassName,
  delay = 0,
  gap = 0.06,
}: RevealHeadlineProps) {
  const { segments, totalWords } = tokenize(parts)

  const renderTokens = (tokens: Token[], key: string) =>
    tokens.map((t, i) =>
      'space' in t ? (
        ' '
      ) : (
        <span
          key={`${key}-${i}`}
          className="-mt-[0.08em] -mb-[0.16em] inline-block overflow-hidden pt-[0.08em] pb-[0.16em] align-top"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '115%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + t.index * gap }}
          >
            {t.word}
          </motion.span>
        </span>
      ),
    )

  return (
    <Tag className={className}>
      {segments.map((seg, si) => {
        if ('br' in seg) return <br key={si} />
        if (!seg.highlight) return renderTokens(seg.tokens, `s${si}`)
        return (
          <span
            key={si}
            className={cn(highlightClassName, underline && 'relative inline-block whitespace-nowrap')}
          >
            {renderTokens(seg.tokens, `s${si}`)}
            {underline && (
              <motion.span
                aria-hidden
                className={cn(
                  'absolute inset-x-0 -bottom-[0.06em] h-[0.07em] origin-left rounded-pill bg-(image:--gradient-accent-btn)',
                  underlineClassName,
                )}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, ease: EASE, delay: delay + totalWords * gap + 0.45 }}
              />
            )}
          </span>
        )
      })}
    </Tag>
  )
}
