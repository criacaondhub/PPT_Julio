import { cn } from '@/lib/utils'
import { Card, CardTitle } from './Card'
import { RichText } from './RichText'
import { Rise } from './Rise'
import { useTone } from './tone'

interface Letter {
  letter: string
  title: string
  sub: string
  text: string
}

/** Cartões de sigla (SPIN, BANT): letra gigante + nome + subtítulo + pergunta. */
export function LetterCards({ letters, focus, compact }: { letters: readonly Letter[]; focus?: string; compact?: boolean }) {
  const t = useTone()
  return (
    <div className="grid grid-cols-4 gap-grid">
      {letters.map((l, i) => (
        <Rise key={l.letter + l.title} d={i} base={0.7} className="flex">
          <Card variant={l.title === focus ? 'focus' : 'default'} className="flex-1 gap-3">
            <p className={cn(compact ? 'text-h1' : 'text-display', 'font-semibold', t.accent)} aria-hidden>
              {l.letter}
            </p>
            <CardTitle>{l.title}</CardTitle>
            <p className={cn('text-body-sm', t.muted)}>{l.sub}</p>
            <p className={cn('mt-2', compact ? 'text-body-sm' : 'text-body', t.body)}>
              <RichText text={l.text} />
            </p>
          </Card>
        </Rise>
      ))}
    </div>
  )
}
