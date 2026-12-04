import { cn } from '@/lib/utils'

const gridLines = (color: string) =>
  `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`

/** Fundo dos slides claros: gradient-light + grade sutil + brilho azul suave no canto. */
export function LightBackdrop({ className }: { className?: string }) {
  const mask = 'radial-gradient(ellipse 55% 70% at 92% 0%, #000 0%, transparent 78%)'
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden>
      <div className="absolute inset-0 bg-(image:--gradient-light)" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: gridLines('color-mix(in oklab, var(--color-text) 6%, transparent)'),
          backgroundSize: '120px 120px',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <div
        className="absolute -top-[760px] -right-[560px] size-[1500px] rounded-pill"
        style={{
          background: 'radial-gradient(circle, color-mix(in oklab, var(--color-accent) 12%, transparent) 0%, transparent 62%)',
        }}
      />
    </div>
  )
}

/** Fundo do slide Acento: gradient-accent + reflexo de vidro + grade clara. */
export function AccentBackdrop({ className }: { className?: string }) {
  const mask = 'radial-gradient(ellipse 70% 80% at 80% 50%, #000 0%, transparent 80%)'
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden>
      <div className="absolute inset-0 bg-(image:--gradient-accent)" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-(image:--gradient-glass) opacity-40" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: gridLines('color-mix(in oklab, var(--color-on-dark) 10%, transparent)'),
          backgroundSize: '120px 120px',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
    </div>
  )
}
