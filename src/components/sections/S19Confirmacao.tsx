import { TbBrandWhatsapp } from 'react-icons/tb'
import { Card } from '@/components/ui/Card'
import { ChatBubble, PhotoSeal } from '@/components/ui/Extras'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { SlideHeader } from '@/components/ui/SlideHeader'
import { CONFIRMACAO } from '@/config/content'

/** 19 · As mensagens que fazem o paciente aparecer — Claro · selo "Pode tirar foto" */
export function S19Confirmacao() {
  const { title, messages } = CONFIRMACAO

  return (
    <Slide surface="light">
      <PhotoSeal />
      <SlideHeader title={title} narrow />

      <div className="my-auto grid grid-cols-3 gap-grid">
        {messages.map((m, i) => (
          <Rise key={m.label} d={i} base={0.6} className="flex">
            <Card dense className="flex-1 gap-5">
              <div className="flex items-center justify-between">
                <p className="text-label font-semibold text-accent uppercase">{m.label}</p>
                <TbBrandWhatsapp className="size-8 text-whatsapp" aria-hidden />
              </div>
              {/* Área de conversa */}
              <div className="flex flex-1 flex-col items-end justify-start rounded-card-inner border border-border bg-background p-5 pb-8">
                <ChatBubble text={m.text} className="max-w-[92%]" />
              </div>
            </Card>
          </Rise>
        ))}
      </div>
    </Slide>
  )
}
