import { DADO_JORNADA } from '@/config/content'
import { StatsSlide } from '@/components/ui/StatsSlide'

/** 06 · Investem para atrair, poucas olham o depois — Claro */
export function S06DadoJornada() {
  return <StatsSlide surface="light" data={DADO_JORNADA} />
}
