import { motion } from 'framer-motion'
import { TbCamera, TbChecks } from 'react-icons/tb'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { useSurface } from './deck-context'
import { RichText } from './RichText'
import { Rise } from './Rise'
import { useTone } from './tone'

/** Fonte de dados no rodapé do slide (design-system.md §3). */
export function Source({ text }: { text: string }) {
  const t = useTone()
  return (
    <Rise base={1.2} className={cn('absolute bottom-source left-0 text-caption', t.muted)}>
      <p>{text}</p>
    </Rise>
  )
}

/** Selo "Pode tirar foto" — canto superior direito do container. */
export function PhotoSeal() {
  return (
    <motion.div
      className="absolute top-16 right-0 grid size-[200px] place-items-center overflow-hidden rounded-pill border-4 border-dashed border-on-dark/60 bg-(image:--gradient-accent) text-on-dark shadow-btn-accent"
      initial={{ opacity: 0, scale: 0.6, rotate: -24 }}
      animate={{ opacity: 1, scale: 1, rotate: -8 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
      role="img"
      aria-label="Pode tirar foto deste slide"
    >
      <span className="absolute inset-y-0 w-[40%] animate-shine bg-(image:--gradient-shine)" aria-hidden />
      <span className="relative flex flex-col items-center gap-2 text-center">
        <TbCamera className="size-16" aria-hidden />
        <span className="font-mono text-tag leading-tight font-semibold tracking-[0.08em] uppercase">
          Pode
          <br />
          tirar foto
        </span>
      </span>
    </motion.div>
  )
}

interface AvatarProps {
  src?: string
  initials?: string
  alt: string
  size?: number
  className?: string
}

/** Avatar circular (componente de interface — leva raio pill). */
export function Avatar({ src, initials, alt, size = 88, className }: AvatarProps) {
  const t = useTone()
  const box = cn('shrink-0 rounded-pill ring-[3px]', t.ring, className)
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={cn(box, 'object-cover object-[center_22%]')}
        style={{ width: size, height: size }}
      />
    )
  }
  return (
    <span
      className={cn(box, 'grid place-items-center bg-(image:--gradient-accent) font-semibold text-on-dark')}
      style={{ width: size, height: size, fontSize: size * 0.32 }}
      role="img"
      aria-label={alt}
    >
      {initials}
    </span>
  )
}

/** Balão de mensagem no estilo WhatsApp (mensagem enviada pela clínica). */
export function ChatBubble({ text, time, className }: { text: string; time?: string; className?: string }) {
  const surface = useSurface()
  return (
    <div
      className={cn(
        'relative rounded-card-inner rounded-tr-[4px] px-6 pt-5 pb-4 text-body-sm',
        surface === 'light' ? 'bg-accent-soft text-text' : 'bg-on-dark/10 text-on-dark',
        className,
      )}
    >
      <p>
        <RichText text={text} />
      </p>
      {time && (
        <p className="mt-2 flex items-center justify-end gap-1 font-mono text-[20px] opacity-60">
          {time}
          <TbChecks className="size-6 text-accent" aria-hidden />
        </p>
      )}
    </div>
  )
}

/** Faixa de destaque suave (balão grande / caixa de aviso). */
export function Callout({ text, className }: { text: string; className?: string }) {
  const t = useTone()
  const surface = useSurface()
  return (
    <div
      className={cn(
        'rounded-card px-10 py-7 text-body',
        surface === 'light' ? 'bg-accent-soft text-text' : 'bg-on-dark/10 text-on-dark',
        className,
      )}
    >
      <p className={t.title}>
        <RichText text={text} />
      </p>
    </div>
  )
}
