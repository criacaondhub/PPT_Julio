import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE } from '@/lib/motion'
import { useDeck, VisibleContext } from './deck-context'

interface FragmentProps {
  /** Em qual clique este elemento aparece (1 = primeiro clique) */
  at: number
  className?: string
  children: ReactNode
}

/** Elemento revelado por clique (design-system.md §0 e §5). */
export function Fragment({ at, className, children }: FragmentProps) {
  const { step } = useDeck()
  const visible = step >= at

  return (
    <VisibleContext.Provider value={visible}>
      <motion.div
        className={className}
        initial={false}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5, ease: EASE }}
        aria-hidden={!visible}
      >
        {children}
      </motion.div>
    </VisibleContext.Provider>
  )
}
