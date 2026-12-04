import type { Transition, Variants } from 'framer-motion'

/** Curva do site (design-system.md §5): cubic-bezier(.22, 1, .36, 1) */
export const EASE = [0.22, 1, 0.36, 1] as const

/** Troca de slide: fade 0.45s */
export const slideTransition: Transition = { duration: 0.45, ease: EASE }

/** Escalonamento padrão entre elementos irmãos */
export const STAGGER = 0.15

/** Container que escalona a entrada dos filhos */
export const stagger = (delayChildren = 0, staggerChildren = STAGGER): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
})

/** Entrada de elementos: opacity 0 → 1, y 24 → 0, 0.7s */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

/** Só opacidade, para elementos que não devem se deslocar */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: EASE } },
}
