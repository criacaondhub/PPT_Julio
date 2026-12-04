import type { ReactNode } from 'react'
import type { Surface } from '@/components/ui/deck-context'
import { Source } from '@/components/ui/Extras'
import { Stat } from '@/components/ui/Numbers'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'

interface StatsSlideProps {
  surface: Surface
  backdrop?: ReactNode
  data: {
    eyebrow: string
    title: string
    stats: readonly { value: string; text: string }[]
    source: string
  }
}

/** Layout compartilhado dos slides "O que os dados dizem" (05, 06, 07). */
export function StatsSlide({ surface, backdrop, data }: StatsSlideProps) {
  return (
    <Slide surface={surface} backdrop={backdrop}>
      <SlideHeader eyebrow={data.eyebrow} title={data.title} />
      <div className="my-auto flex gap-grid">
        {data.stats.map((s, i) => (
          <Stat key={s.value + s.text} value={s.value} text={s.text} d={i} />
        ))}
      </div>
      <Source text={data.source} />
    </Slide>
  )
}
