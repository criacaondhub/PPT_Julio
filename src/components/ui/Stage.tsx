import { useLayoutEffect, useRef, type ReactNode } from 'react'

const STAGE_W = 1920
const STAGE_H = 1080

const transformFor = () => {
  const scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H)
  return `translate(-50%, -50%) scale(${scale})`
}

/**
 * Palco fixo 1920×1080 escalado para caber na janela (design-system.md §0).
 * Fora do palco: letterbox na cor `text`.
 * A escala é aplicada direto no elemento (sem re-render da apresentação a cada resize).
 */
export function Stage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const apply = () => {
      if (ref.current) ref.current.style.transform = transformFor()
    }
    apply()
    window.addEventListener('resize', apply)
    return () => window.removeEventListener('resize', apply)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden bg-text">
      <div
        ref={ref}
        className="absolute top-1/2 left-1/2 h-(--stage-height) w-(--stage-width) overflow-hidden"
        style={{ transform: transformFor() }}
      >
        {children}
      </div>
    </div>
  )
}
