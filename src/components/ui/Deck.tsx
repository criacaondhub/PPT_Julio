import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type ComponentType, type MouseEvent } from 'react'
import { DECK } from '@/config/content'
import { NOTES, type SlideId } from '@/config/notes'
import { EASE, slideTransition } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { DeckContext, type Surface } from './deck-context'
import { Stage } from './Stage'

export interface SlideDef {
  id: SlideId
  surface: Surface
  /** Quantidade de cliques de revelação (fragments) antes de avançar de slide */
  steps: number
  Component: ComponentType
}

/** `?reveal` na URL mostra todos os fragments (conferência visual). */
const REVEAL_ALL = new URLSearchParams(window.location.search).has('reveal')

function indexFromHash(total: number) {
  const n = Number.parseInt(window.location.hash.slice(1), 10)
  return Number.isFinite(n) && n >= 1 && n <= total ? n - 1 : 0
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Texto discreto (contador, dica) com 4,5:1 em cada superfície (WCAG AA) */
const QUIET_TEXT: Record<Surface, string> = {
  light: 'text-text-muted',
  dark: 'text-on-dark/50',
  accent: 'text-on-dark/70',
}

export function Deck({ slides }: { slides: SlideDef[] }) {
  const total = slides.length
  const [pos, setPos] = useState(() => {
    const index = indexFromHash(total)
    return { index, step: REVEAL_ALL ? slides[index].steps : 0 }
  })
  const [notesOpen, setNotesOpen] = useState(false)
  const [hintVisible, setHintVisible] = useState(true)
  const [cursorIdle, setCursorIdle] = useState(false)
  const notesRef = useRef<HTMLDivElement>(null)

  const go = useCallback(
    (index: number, atEnd = false) => {
      if (index < 0 || index >= total) return
      setPos({ index, step: atEnd || REVEAL_ALL ? slides[index].steps : 0 })
    },
    [slides, total],
  )

  const next = useCallback(() => {
    setPos((p) => {
      if (p.step < slides[p.index].steps) return { ...p, step: p.step + 1 }
      if (p.index >= total - 1) return p
      const index = p.index + 1
      return { index, step: REVEAL_ALL ? slides[index].steps : 0 }
    })
  }, [slides, total])

  const prev = useCallback(() => {
    setPos((p) => {
      if (p.step > 0 && !REVEAL_ALL) return { ...p, step: p.step - 1 }
      if (p.index <= 0) return p
      const index = p.index - 1
      return { index, step: slides[index].steps }
    })
  }, [slides])

  // URL #n acompanha o slide atual; editar o hash navega.
  useEffect(() => {
    const hash = `#${pos.index + 1}`
    if (window.location.hash !== hash) history.replaceState(null, '', hash)
  }, [pos.index])

  useEffect(() => {
    const onHash = () => go(indexFromHash(total))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [go, total])

  // Teclado (inclui passadores de slide, que enviam PageUp/PageDown).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
        case 'Enter':
          e.preventDefault()
          next()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
        case 'Backspace':
          e.preventDefault()
          prev()
          break
        case 'Home':
          e.preventDefault()
          go(0)
          break
        case 'End':
          e.preventDefault()
          go(total - 1, true)
          break
        case 'f':
        case 'F':
          if (document.fullscreenElement) void document.exitFullscreen()
          else void document.documentElement.requestFullscreen?.()
          break
        case 'n':
        case 'N':
          setNotesOpen((open) => !open)
          break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, go, total])

  // Dica de atalhos some depois de 6s.
  useEffect(() => {
    const t = window.setTimeout(() => setHintVisible(false), 6000)
    return () => window.clearTimeout(t)
  }, [])

  // Cursor some após 2.5s parado (modo apresentação).
  useEffect(() => {
    let t = 0
    const onMove = () => {
      setCursorIdle(false)
      window.clearTimeout(t)
      t = window.setTimeout(() => setCursorIdle(true), 2500)
    }
    onMove()
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.clearTimeout(t)
    }
  }, [])

  const onClick = (e: MouseEvent) => {
    if (notesRef.current?.contains(e.target as Node)) return
    if (e.clientX < window.innerWidth * 0.25) prev()
    else next()
  }

  const current = slides[pos.index]
  const onDark = current.surface !== 'light'
  const progress = total > 1 ? pos.index / (total - 1) : 1

  return (
    <div
      className={cn('fixed inset-0 select-none', cursorIdle && !notesOpen && 'cursor-none')}
      onClick={onClick}
    >
      <Stage>
        <AnimatePresence>
          <motion.div
            key={current.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={slideTransition}
          >
            <DeckContext.Provider value={{ step: pos.step }}>
              <current.Component />
            </DeckContext.Provider>
          </motion.div>
        </AnimatePresence>

        {/* Barra de progresso */}
        <div
          className={cn('absolute inset-x-0 bottom-0 h-1', onDark ? 'bg-on-dark/10' : 'bg-border')}
          aria-hidden
        >
          <motion.div
            className={cn('h-full origin-left', onDark ? 'bg-accent-on-dark' : 'bg-accent')}
            initial={false}
            animate={{ scaleX: progress }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </div>

        {/* Contador */}
        <p
          className={cn(
            'absolute right-8 bottom-8 font-mono text-tag font-semibold tabular-nums',
            QUIET_TEXT[current.surface],
          )}
          aria-live="polite"
        >
          {pad(pos.index + 1)} / {pad(total)}
        </p>
      </Stage>

      {/* Dica de atalhos (fora do palco, some sozinha; cor acompanha o slide em que a apresentação abriu) */}
      <p
        className={cn(
          'pointer-events-none fixed bottom-3 left-4 text-[13px] transition-opacity duration-1000',
          onDark ? 'text-on-dark/70' : 'text-text-muted',
          hintVisible ? 'opacity-100' : 'opacity-0',
        )}
      >
        {DECK.hint}
      </p>

      {/* Notas do apresentador */}
      {notesOpen && (
        <div
          ref={notesRef}
          className="fixed inset-x-0 bottom-0 max-h-[38vh] cursor-auto overflow-auto border-t-[3px] border-accent bg-text/95 px-7 pt-4 pb-10 text-on-dark backdrop-blur-md select-text"
        >
          <p className="mb-2 font-mono text-[12px] font-semibold tracking-[0.08em] text-accent-on-dark uppercase">
            Notas · {pad(pos.index + 1)}/{pad(total)} · clique {pos.step}/{current.steps}
          </p>
          <p className="text-[18px] leading-normal whitespace-pre-wrap">{NOTES[current.id]}</p>
        </div>
      )}

      <span className="sr-only">{DECK.title}</span>
    </div>
  )
}
