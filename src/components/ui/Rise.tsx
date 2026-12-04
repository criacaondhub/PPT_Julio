import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE, STAGGER } from '@/lib/motion'

interface RiseProps {
  /** Posição na fila de entrada (0, 1, 2…) — cada passo soma 0.15s */
  d?: number
  /** Atraso base, antes da fila */
  base?: number
  className?: string
  children: ReactNode
}

/** Entrada padrão: opacity 0 → 1, y 24 → 0, 0.7s (design-system.md §5). */
export function Rise({ d = 0, base = 0.4, className, children }: RiseProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: base + d * STAGGER }}
    >
      {children}
    </motion.div>
  )
}
