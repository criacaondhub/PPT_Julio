import { TbBrandWhatsapp, TbMail, TbPhone } from 'react-icons/tb'
import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { PhotoSeal } from '@/components/ui/Extras'
import { RichText } from '@/components/ui/RichText'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { CADENCIA, type Channel } from '@/config/content'
import { cn } from '@/lib/utils'

/** Canal → ícone e cor (design-system.md §1: WhatsApp yes · Ligação accent-on-dark · E-mail on-dark/70) */
const CHANNEL = {
  whatsapp: { Icon: TbBrandWhatsapp, badge: 'bg-yes text-on-dark' },
  call: { Icon: TbPhone, badge: 'bg-accent-on-dark text-text' },
  email: { Icon: TbMail, badge: 'bg-on-dark/70 text-text' },
} satisfies Record<Channel, unknown>

function ChannelBadge({ ch, size = 'md' }: { ch: Channel; size?: 'md' | 'sm' }) {
  const { Icon, badge } = CHANNEL[ch]
  return (
    <span className={cn('grid shrink-0 place-items-center rounded-pill', badge, size === 'md' ? 'size-14' : 'size-10')} aria-hidden>
      <Icon className={size === 'md' ? 'size-8' : 'size-6'} />
    </span>
  )
}

/** 25 · Cadência de 10 dias, 10 touchpoints — Escuro · container largo · selo "Pode tirar foto" */
export function S25Cadencia() {
  const { title, days, channelLabel, rows, legend, lead } = CADENCIA

  return (
    <Slide surface="dark" wide backdrop={<AuroraBackdrop anchor="bottom-left" />}>
      <PhotoSeal />
      <SlideHeader title={title} narrow />

      <div className="mt-[136px] grid grid-cols-[240px_repeat(6,1fr)] gap-3">
        <div />
        {days.map((d, i) => (
          <Rise key={d} d={i} base={0.5}>
            <p className="py-2 text-center text-h3 font-semibold text-accent-on-dark">{d}</p>
          </Rise>
        ))}

        {rows.map((row) => (
          <div key={row.label} className="contents">
            <Rise base={0.5} className="flex items-center">
              <p className="text-body-sm text-on-dark/70">{row.label}</p>
            </Rise>
            {row.cells.map((cell, i) =>
              cell ? (
                <Rise key={i} d={i} base={0.65}>
                  <div className="flex flex-col items-center gap-3 rounded-card-inner border border-on-dark/10 bg-surface-dark px-2 py-5 shadow-card-dark">
                    <ChannelBadge ch={cell.ch} />
                    <p className="text-caption text-on-dark">{'label' in cell ? cell.label : channelLabel[cell.ch]}</p>
                  </div>
                </Rise>
              ) : (
                <Rise key={i} d={i} base={0.65}>
                  <div className="h-full min-h-[132px] rounded-card-inner border-2 border-dashed border-on-dark/15" aria-hidden />
                </Rise>
              ),
            )}
          </div>
        ))}
      </div>

      <Rise base={1.6} className="mt-6 flex items-center gap-10 pl-[252px]">
        {legend.map((l) => (
          <p key={l.ch} className="flex items-center gap-3 text-body-sm text-on-dark/70">
            <ChannelBadge ch={l.ch} size="sm" />
            {l.label}
          </p>
        ))}
      </Rise>

      <div className="flex-1" />
      <Rise base={1.8} className="text-lead text-on-dark/70">
        <p>
          <RichText text={lead} />
        </p>
      </Rise>
    </Slide>
  )
}
