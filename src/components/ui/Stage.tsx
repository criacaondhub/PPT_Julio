import { useLayoutEffect, useRef, type ReactNode } from 'react'

/** Palco de referência: o conteúdo é desenhado para 1920×1080 (design-system.md §0). */
const BASE_W = 1920
const BASE_H = 1080
const BASE_ASPECT = BASE_W / BASE_H

/**
 * Faixa de proporções em que o palco se estica para preencher a tela inteira.
 * 4:3 (projetores antigos) até 21:9 (ultrawide). Fora dela (ex.: celular em pé),
 * o palco para de esticar e sobra uma faixa na cor de fundo.
 */
const MIN_ASPECT = 4 / 3
const MAX_ASPECT = 21 / 9

function layout() {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const aspect = Math.min(Math.max(vw / vh, MIN_ASPECT), MAX_ASPECT)

  // Um dos lados fica no tamanho de referência; o outro cresce para casar com a tela.
  const width = aspect >= BASE_ASPECT ? BASE_H * aspect : BASE_W
  const height = aspect >= BASE_ASPECT ? BASE_H : BASE_W / aspect
  const scale = Math.min(vw / width, vh / height)

  return { width, height, transform: `translate(-50%, -50%) scale(${scale})` }
}

function apply(el: HTMLElement) {
  const { width, height, transform } = layout()
  el.style.width = `${width}px`
  el.style.height = `${height}px`
  el.style.transform = transform
}

/**
 * Palco escalado que preenche a tela inteira.
 * O conteúdo continua centralizado no container de 1440/1680px; o que cresce
 * são as margens e os fundos (brilhos, grade, fotos sangradas).
 * A escala é aplicada direto no elemento (sem re-render a cada resize).
 */
export function Stage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const onResize = () => apply(el)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const initial = layout()

  return (
    <div className="fixed inset-0 overflow-hidden bg-text">
      <div
        ref={ref}
        className="absolute top-1/2 left-1/2 overflow-hidden"
        style={{ width: initial.width, height: initial.height, transform: initial.transform }}
      >
        {children}
      </div>
    </div>
  )
}
