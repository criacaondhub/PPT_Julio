import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type GlowAnchor = 'bottom-right' | 'top-right' | 'bottom-left' | 'center'

const ANCHOR: Record<GlowAnchor, { glow: string; mask: string }> = {
  'bottom-right': { glow: '-right-[360px] -bottom-[620px]', mask: '78% 92%' },
  'top-right': { glow: '-right-[360px] -top-[620px]', mask: '78% 8%' },
  'bottom-left': { glow: '-left-[360px] -bottom-[620px]', mask: '22% 92%' },
  center: { glow: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2', mask: '50% 50%' },
}

/**
 * Fundo decorativo dos slides escuros: grade técnica de 120px
 * (alinhada ao palco e ao container) + brilho azul do accent, em deriva lenta.
 */
export function AuroraBackdrop({
  anchor = 'bottom-right',
  grid = 'soft',
  className,
}: {
  anchor?: GlowAnchor
  /** strong = malha quadriculada bem visível em todo o slide */
  grid?: 'soft' | 'strong'
  className?: string
}) {
  const a = ANCHOR[anchor]
  const gridAlpha = grid === 'strong' ? 13 : 9
  const gridMask =
    grid === 'strong'
      ? `radial-gradient(ellipse 95% 95% at ${a.mask}, #000 30%, transparent 100%)`
      : `radial-gradient(ellipse 60% 85% at ${a.mask}, #000 0%, transparent 80%)`
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden>
      {/* Grade */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            `linear-gradient(to right, color-mix(in oklab, var(--color-on-dark) ${gridAlpha}%, transparent) 1px, transparent 1px),` +
            `linear-gradient(to bottom, color-mix(in oklab, var(--color-on-dark) ${gridAlpha}%, transparent) 1px, transparent 1px)`,
          backgroundSize: '120px 120px',
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
        }}
      />

      {/* Brilho principal */}
      <motion.div
        className={cn('absolute size-[1500px] rounded-pill', a.glow)}
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklab, var(--color-accent) 90%, transparent) 0%, color-mix(in oklab, var(--color-accent) 35%, transparent) 36%, transparent 66%)',
        }}
        animate={{ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 16, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Brilho frio de apoio */}
      <motion.div
        className={cn('absolute size-[900px] rounded-pill opacity-70', a.glow)}
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklab, var(--color-accent-on-dark) 22%, transparent) 0%, transparent 60%)',
        }}
        animate={{ x: [0, 80, 0], y: [0, 30, 0] }}
        transition={{ duration: 22, ease: 'easeInOut', repeat: Infinity }}
      />

      {/* Vinheta para assentar o texto */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, var(--color-text) 0%, color-mix(in oklab, var(--color-text) 40%, transparent) 40%, transparent 62%)',
        }}
      />
    </div>
  )
}
