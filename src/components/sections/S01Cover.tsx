import { motion } from 'framer-motion'
import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { RevealHeadline } from '@/components/ui/RevealHeadline'
import { Slide } from '@/components/ui/Slide'
import { COVER } from '@/config/content'
import { EASE } from '@/lib/motion'

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
})

/** 01 · Capa — superfície Escuro */
export function S01Cover() {
  const { logo, host, title, lead, speaker } = COVER

  return (
    <Slide surface="dark" backdrop={<AuroraBackdrop anchor="bottom-right" />}>
      {/* Topo: marca do evento + anfitrião */}
      <motion.div className="flex items-center gap-8" {...enter(0.1)}>
        <img src={logo.src} alt={logo.alt} className="h-[72px] w-auto" />
        <span className="h-12 w-px bg-on-dark/20" aria-hidden />
        <p className="text-label font-semibold text-on-dark/60 uppercase">{host}</p>
      </motion.div>

      <div className="flex-1" />

      {/* Título */}
      <RevealHeadline
        as="h1"
        parts={title}
        className="text-h1 text-on-dark"
        highlightClassName="text-accent-on-dark"
        underline
        delay={0.35}
      />

      <motion.p className="mt-10 max-w-[1100px] text-lead text-on-dark/70" {...enter(1.5)}>
        {lead}
      </motion.p>

      <div className="flex-1" />

      {/* Rodapé: palestrante */}
      <motion.div className="flex items-center gap-6 border-t border-on-dark/15 pt-8" {...enter(1.75)}>
        <img
          src={speaker.photo}
          alt={speaker.name}
          className="size-16 rounded-pill object-cover object-[center_18%] ring-2 ring-accent-on-dark ring-offset-4 ring-offset-text"
        />
        <div>
          <p className="text-body font-semibold text-on-dark">{speaker.name}</p>
          <p className="text-body-sm text-on-dark/60">{speaker.role}</p>
        </div>
      </motion.div>
    </Slide>
  )
}
