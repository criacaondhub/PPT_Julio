import type { ComponentType, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { RichText } from './RichText'
import { useTone } from './tone'

export type CardVariant = 'default' | 'focus' | 'alert'

interface CardProps {
  /** focus = a opção certa (borda accent + brilho) · alert = problema (borda no) */
  variant?: CardVariant
  dense?: boolean
  className?: string
  children: ReactNode
}

export function Card({ variant = 'default', dense, className, children }: CardProps) {
  const t = useTone()
  const look = variant === 'focus' ? t.cardFocus : variant === 'alert' ? t.cardAlert : t.card
  return (
    <div className={cn('flex flex-col gap-4 rounded-card', dense ? 'p-card-dense' : 'p-card', look, className)}>
      {children}
    </div>
  )
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  const t = useTone()
  return <h3 className={cn('text-h3', t.title, className)}>{children}</h3>
}

export function CardBody({ text, className }: { text: string; className?: string }) {
  const t = useTone()
  return (
    <p className={cn('text-body', t.body, className)}>
      <RichText text={text} />
    </p>
  )
}

export type TagVariant = 'accent' | 'calm' | 'no' | 'yes'

/** Pílula mono em caixa alta (design-system.md §1, mapeamento de .tag). */
export function Tag({ variant = 'accent', className, children }: { variant?: TagVariant; className?: string; children: ReactNode }) {
  const t = useTone()
  const look = {
    accent: 'bg-(image:--gradient-accent-btn) text-on-dark shadow-btn-accent',
    calm: t.tagCalm,
    no: 'bg-no text-on-dark',
    yes: 'bg-(image:--gradient-cta) text-on-dark shadow-btn-cta',
  }[variant]
  return (
    <p className={cn('self-start rounded-pill px-4 py-2 font-mono text-tag font-semibold uppercase', look, className)}>
      {children}
    </p>
  )
}

/** Ícone dentro de um quadrado suave na cor de destaque. */
export function IconBadge({ icon: Icon, className }: { icon: ComponentType<{ className?: string }>; className?: string }) {
  const t = useTone()
  return (
    <span className={cn('grid size-16 shrink-0 place-items-center rounded-card-inner', t.iconBadge, className)} aria-hidden>
      <Icon className="size-8" />
    </span>
  )
}

/** Lista com marcador em ícone. */
export function IconList({
  items,
  icon: Icon,
  iconClassName,
  className,
}: {
  items: readonly string[]
  icon: ComponentType<{ className?: string }>
  iconClassName?: string
  className?: string
}) {
  const t = useTone()
  return (
    <ul className={cn('flex flex-col gap-4', className)}>
      {items.map((item) => (
        <li key={item} className={cn('flex items-start gap-4 text-body', t.body)}>
          <Icon className={cn('mt-[0.2em] size-7 shrink-0', iconClassName ?? t.accent)} aria-hidden />
          <span>
            <RichText text={item} />
          </span>
        </li>
      ))}
    </ul>
  )
}
