import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import type { Surface } from './deck-context'

const SURFACE: Record<Surface, string> = {
  light: 'bg-background text-text',
  dark: 'bg-text text-on-dark',
  accent: 'bg-(image:--gradient-accent) text-on-dark',
}

interface SlideProps {
  surface: Surface
  /** Container largo (1680px) — só nos slides densos (design-system.md §3) */
  wide?: boolean
  /** Camada decorativa atrás do conteúdo (fundos, brilhos, fotos sangradas) */
  backdrop?: ReactNode
  className?: string
  children: ReactNode
}

/** Moldura de um slide: superfície + área segura + container centralizado. */
export function Slide({ surface, wide, backdrop, className, children }: SlideProps) {
  return (
    <section className={cn('absolute inset-0 flex overflow-hidden', SURFACE[surface])}>
      {backdrop}
      <div
        className={cn(
          'relative mx-auto flex w-full flex-col py-stage-y',
          wide ? 'max-w-stage-wide' : 'max-w-stage',
          className,
        )}
      >
        {children}
      </div>
    </section>
  )
}
