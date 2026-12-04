import { motion } from 'framer-motion'
import { TbCheck, TbClock } from 'react-icons/tb'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { CRM } from '@/config/content'
import { EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Deal = (typeof CRM)['stages'][number]['deals'][number]

function DealCard({ deal }: { deal: Deal }) {
  const alert = 'alert' in deal
  const done = 'done' in deal
  return (
    <div
      className={cn(
        'flex flex-col gap-1 rounded-[12px] border px-3.5 py-3',
        alert ? 'border-no bg-no-soft' : 'border-border bg-background',
      )}
    >
      <p className="text-body-sm font-semibold whitespace-nowrap text-text">{deal.name}</p>
      <p className="text-caption text-text-body">{deal.channel}</p>
      <p
        className={cn(
          'flex items-center gap-2 text-caption whitespace-nowrap',
          alert ? 'font-semibold text-no' : done ? 'font-semibold text-yes' : 'text-text-body',
        )}
      >
        {done ? <TbCheck className="size-5" aria-hidden /> : <TbClock className="size-5" aria-hidden />}
        {deal.time}
        {alert && (
          <span className="relative ml-auto flex size-2.5" aria-hidden>
            <span className="absolute inset-0 animate-live-ping rounded-pill bg-no" />
            <span className="relative size-2.5 rounded-pill bg-no" />
          </span>
        )}
      </p>
    </div>
  )
}

/** 08 · WhatsApp não é CRM, é canal de comunicação — Claro · container largo */
export function S08Crm() {
  const { title, stages, rulesLabel, rules } = CRM

  return (
    <Slide surface="light" wide>
      <SlideHeader title={title} />

      <Rise base={0.5} className="mt-12 flex gap-3 rounded-card border border-border bg-background p-4 shadow-card">
        {stages.map((s, i) => (
          <div key={s.name} className="flex flex-1 flex-col gap-3 rounded-card-inner bg-surface-soft p-3.5">
            <div className="flex flex-col gap-1">
              <p className="text-body-sm font-semibold whitespace-nowrap text-text">{s.name}</p>
              <p className="font-mono text-caption text-text-body tabular-nums">{s.meta}</p>
              {/* Volume da etapa: o funil aparece da esquerda para a direita */}
              <div className="mt-1 h-1.5 overflow-hidden rounded-pill bg-border" aria-hidden>
                <motion.div
                  className="h-full rounded-pill bg-(image:--gradient-accent-btn)"
                  initial={{ width: 0 }}
                  animate={{ width: `${s.count}%` }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.8 + i * 0.1 }}
                />
              </div>
            </div>
            {s.deals.map((d, j) => (
              <Rise key={d.name} d={i * 0.5 + j * 0.3} base={0.75}>
                <DealCard deal={d} />
              </Rise>
            ))}
          </div>
        ))}
      </Rise>

      <Rise base={1.6} className="mt-8">
        <p className="mb-3 text-center text-label font-semibold text-accent uppercase">{rulesLabel}</p>
        <div className="flex gap-3 px-4">
          {rules.map((r) => (
            <p key={r} className="flex-1 rounded-[12px] bg-text px-3.5 py-3 text-caption text-on-dark">
              {r}
            </p>
          ))}
        </div>
      </Rise>
    </Slide>
  )
}
