import type { SlideDef } from '@/components/ui/Deck'
import { S01Cover } from './S01Cover'

/** Ordem da apresentação. Cada slide entra aqui depois de aprovado. */
export const SLIDES: SlideDef[] = [
  { id: 'cover', surface: 'dark', steps: 0, Component: S01Cover },
]
