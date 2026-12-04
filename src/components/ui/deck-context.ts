import { createContext, useContext } from 'react'

export type Surface = 'light' | 'dark' | 'accent'

export interface DeckState {
  /** Quantos grupos de revelação (fragments) do slide atual já apareceram */
  step: number
}

export const DeckContext = createContext<DeckState>({ step: 0 })
export const useDeck = () => useContext(DeckContext)

/** Superfície do slide atual — os componentes escolhem cores a partir dela. */
export const SurfaceContext = createContext<Surface>('light')
export const useSurface = () => useContext(SurfaceContext)

/** Falso enquanto o elemento está dentro de um Fragment ainda não revelado. */
export const VisibleContext = createContext(true)
export const useVisible = () => useContext(VisibleContext)
