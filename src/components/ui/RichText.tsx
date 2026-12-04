import { cn } from '@/lib/utils'
import { useTone } from './tone'

/**
 * Texto com marcação leve vinda do content.ts:
 *   **negrito**  → peso 600 na cor de título da superfície
 *   ==destaque== → cor de destaque da superfície
 *   \n           → quebra de linha
 */
export function RichText({ text, highlightClassName }: { text: string; highlightClassName?: string }) {
  const t = useTone()
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==|\n)/g)

  return (
    <>
      {parts.map((p, i) => {
        if (!p) return null
        if (p === '\n') return <br key={i} />
        if (p.startsWith('**')) {
          return (
            <b key={i} className={cn('font-semibold', t.bold)}>
              {p.slice(2, -2)}
            </b>
          )
        }
        if (p.startsWith('==')) {
          return (
            <span key={i} className={highlightClassName ?? t.accent}>
              {p.slice(2, -2)}
            </span>
          )
        }
        return p
      })}
    </>
  )
}
