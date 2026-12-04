import { DADO_WHATSAPP } from '@/config/content'
import { StatsSlide } from '@/components/ui/StatsSlide'

/** 05 · A venda da clínica acontece no WhatsApp — Claro */
export function S05DadoWhatsapp() {
  return <StatsSlide surface="light" data={DADO_WHATSAPP} />
}
