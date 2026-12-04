import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { StatsSlide } from '@/components/ui/StatsSlide'
import { DADO_WHATSAPP } from '@/config/content'

/** 05 · A venda da clínica passa pelo WhatsApp — Escuro (definido pelo usuário em 2026-12-04) */
export function S05DadoWhatsapp() {
  return <StatsSlide surface="dark" backdrop={<AuroraBackdrop anchor="bottom-right" />} data={DADO_WHATSAPP} />
}
