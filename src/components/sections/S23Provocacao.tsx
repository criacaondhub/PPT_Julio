import { motion } from 'framer-motion'
import { TbBrandWhatsapp } from 'react-icons/tb'
import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { Fragment } from '@/components/ui/Fragment'
import { RevealHeadline } from '@/components/ui/RevealHeadline'
import { toParts } from '@/lib/headline'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { Eyebrow } from '@/components/ui/SlideHeader'
import { PROVOCACAO } from '@/config/content'
import { EASE } from '@/lib/motion'

/** Pilha decorativa de notificações chegando — a disputa por atenção no WhatsApp. */
function NotificationStack() {
  const { notifications, notificationText } = PROVOCACAO
  return (
    <div className="absolute top-1/2 right-0 flex w-[360px] -translate-y-1/2 flex-col gap-3" aria-hidden>
      {notifications.map((label, i) => (
        <motion.div
          key={i}
          className="flex items-center gap-4 rounded-card-inner border border-on-dark/10 bg-on-dark/[0.06] px-5 py-4 backdrop-blur-sm"
          style={{ marginLeft: (i % 2) * 28 }}
          initial={{ opacity: 0, x: 60, scale: 0.96 }}
          animate={{ opacity: 1 - i * 0.12, x: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.9 + i * 0.22 }}
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-pill bg-yes text-on-dark">
            <TbBrandWhatsapp className="size-7" />
          </span>
          <span className="flex flex-col">
            <span className="text-body-sm font-semibold text-on-dark">{label}</span>
            <span className="text-caption text-on-dark/50">{notificationText}</span>
          </span>
          <span className="ml-auto size-3 rounded-pill bg-yes" />
        </motion.div>
      ))}
    </div>
  )
}

/** 23 · Quantas mensagens você recebeu hoje? — Escuro · 2 cliques */
export function S23Provocacao() {
  const { eyebrow, first, second, lead } = PROVOCACAO

  return (
    <Slide surface="dark" backdrop={<AuroraBackdrop anchor="top-right" />}>
      <NotificationStack />
      {/* Bloco único centralizado: pergunta, resposta e conclusão com ritmo fixo */}
      <div className="my-auto max-w-[1040px]">
        <Rise base={0.1}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Rise>
        <RevealHeadline parts={toParts(first)} className="mt-8 text-h1 text-on-dark" delay={0.2} />
        <Fragment at={1} className="mt-10">
          <p className="text-h1 font-semibold text-accent-on-dark">{second}</p>
        </Fragment>
        {/* Uma frase por parágrafo: assim o balanceamento de linhas age em cada uma */}
        <Fragment at={2} className="mt-14 border-l-4 border-accent-on-dark/50 pl-8 text-lead text-on-dark/70">
          {lead.split('\n').map((sentence) => (
            <p key={sentence} className="text-balance">
              <RichText text={sentence} />
            </p>
          ))}
        </Fragment>
      </div>
    </Slide>
  )
}
