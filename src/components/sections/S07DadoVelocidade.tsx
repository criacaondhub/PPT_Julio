import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { DADO_VELOCIDADE } from '@/config/content'
import { StatsSlide } from '@/components/ui/StatsSlide'

/** 07 · Quem responde primeiro, leva — Escuro */
export function S07DadoVelocidade() {
  return <StatsSlide surface="dark" backdrop={<AuroraBackdrop anchor="top-right" />} data={DADO_VELOCIDADE} />
}
