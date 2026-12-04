import type { HeadlinePart } from '@/components/ui/RevealHeadline'

export const CONFIG = {
  // ⚠️ PENDENTE — preencher antes do deploy
  FORM_ENDPOINT: '⚠️ PENDENTE',
  WHATSAPP_URL: '⚠️ PENDENTE',
  WHATSAPP_NUMBER: '⚠️ PENDENTE',
  CONTACT_EMAIL: '⚠️ PENDENTE',
  CONTACT_PHONE: '⚠️ PENDENTE',
  DOMAIN: '⚠️ PENDENTE',

  // ⚠️ PREENCHER
  COMPANY_NAME: '⚠️ PREENCHER',
} as const

// Conteúdo dos slides — literal de referencias/palestra-plano-2027-julio-lara.html.
// Notas do apresentador ficam em ./notes.ts (geradas do mesmo arquivo).
export { NOTES, SLIDE_IDS, type SlideId } from './notes'

export const DECK = {
  title: 'Como aumentar sua taxa de conversão — Plano 2027',
} as const

const SPEAKER = {
  name: 'Júlio Lara',
  role: 'CEO e fundador da Nova Dimensão',
  handle: '@_juliolara',
} as const

const LOGO = {
  onDark: { src: 'assets/logo-plano2027-branco.webp', alt: 'Plano 2027' },
  onLight: { src: 'assets/logo-plano2027-azul.webp', alt: 'Plano 2027' },
} as const

/* ── 01 · cover ─────────────────────────────────────────── */
export const COVER = {
  logo: LOGO.onDark,
  host: 'Dr. Gustavo Sá',
  // Original: "Como aumentar sua <hl>taxa de conversão</hl><br>com estratégias comerciais".
  // Quebras ajustadas para o título de 104px caber no container de 1440px.
  title: [
    { text: 'Como aumentar sua' },
    { br: true },
    { text: 'taxa de conversão', highlight: true },
    { br: true },
    { text: 'com estratégias comerciais' },
  ] satisfies readonly HeadlinePart[],
  lead: 'A venda começa no “oi” e só termina no pagamento.',
  speaker: {
    ...SPEAKER,
    photo: 'assets/julio-lara.webp',
  },
} as const
