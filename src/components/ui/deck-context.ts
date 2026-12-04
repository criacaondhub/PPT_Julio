import { createContext, useContext } from 'react'

export type Surface = 'light' | 'dark' | 'accent'

export interface DeckState {
  /** Quantos grupos de revelação (fragments) do slide atual já apareceram */
  step: number
}

export const DeckContext = createContext<DeckState>({ step: 0 })

export const useDeck = () => useContext(DeckContext)
