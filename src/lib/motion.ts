import type { Transition } from 'framer-motion'

/** Curva do site (design-system.md §5): cubic-bezier(.22, 1, .36, 1) */
export const EASE = [0.22, 1, 0.36, 1] as const

/** Troca de slide: fade 0.45s */
export const slideTransition: Transition = { duration: 0.45, ease: EASE }

/** Escalonamento padrão entre elementos irmãos */
export const STAGGER = 0.15
