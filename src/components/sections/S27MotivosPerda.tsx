import { Card, CardTitle, Tag } from '@/components/ui/Card'
import { ChatBubble, PhotoSeal, Source } from '@/components/ui/Extras'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { MOTIVOS_PERDA } from '@/config/content'

/** 27 · Desqualificado é só um dos motivos de perda — Claro · container largo · selo "Pode tirar foto" */
export function S27MotivosPerda() {
  const { title, reasons, source } = MOTIVOS_PERDA

  return (
    <Slide surface="light" wide>
      <PhotoSeal />
      <SlideHeader title={title} narrow />

      <div className="mt-heading grid grid-cols-5 gap-grid-dense">
        {reasons.map((r, i) => {
          const stop = 'stop' in r
          return (
            <Rise key={r.title} d={i} base={0.6} className="flex">
              <Card dense variant={stop ? 'alert' : 'default'} className="flex-1 gap-4">
                <Tag variant={stop ? 'no' : 'calm'}>{r.when}</Tag>
                <CardTitle>{r.title}</CardTitle>
                {'message' in r ? (
                  <ChatBubble text={r.message} className="mt-1" />
                ) : (
                  <p className="mt-1 text-body text-text">{r.action}</p>
                )}
              </Card>
            </Rise>
          )
        })}
      </div>

      <Source text={source} />
    </Slide>
  )
}
