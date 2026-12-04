import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AuroraBackdrop } from './AuroraBackdrop'
import { AccentBackdrop, LightBackdrop } from './Backdrops'
import { SurfaceContext, type Surface } from './deck-context'

const SURFACE: Record<Surface, string> = {
  light: 'bg-background text-text',
  dark: 'bg-text text-on-dark',
  accent: 'bg-accent text-on-dark',
}

const DEFAULT_BACKDROP: Record<Surface, ReactNode> = {
  light: <LightBackdrop />,
  dark: <AuroraBackdrop />,
  accent: <AccentBackdrop />,
}

interface SlideProps {
  surface: Surface
  /** Container largo (1680px) — só nos slides densos (design-system.md §3) */
  wide?: boolean
  /** Camada decorativa atrás do conteúdo. Omitido = padrão da superfície; `null` = nenhuma. */
  backdrop?: ReactNode
  /** Elementos sangrados fora do container (fotos de composição) */
  bleed?: ReactNode
  className?: string
  children: ReactNode
}

/** Moldura de um slide: superfície + área segura + container centralizado. */
export function Slide({ surface, wide, backdrop, bleed, className, children }: SlideProps) {
  return (
    <SurfaceContext.Provider value={surface}>
      <section className={cn('absolute inset-0 flex overflow-hidden', SURFACE[surface])}>
        {backdrop === undefined ? DEFAULT_BACKDROP[surface] : backdrop}
        {bleed}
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
    </SurfaceContext.Provider>
  )
}
