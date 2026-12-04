import { AuroraBackdrop } from '@/components/ui/AuroraBackdrop'
import { Card, CardBody, CardTitle, Tag } from '@/components/ui/Card'
import { Avatar } from '@/components/ui/Extras'
import { RevealHeadline } from '@/components/ui/RevealHeadline'
import { Rise } from '@/components/ui/Rise'
import { Slide } from '@/components/ui/Slide'
import { Eyebrow } from '@/components/ui/SlideHeader'
import { ENCERRAMENTO } from '@/config/content'
import { toParts } from '@/lib/headline'

/** 33 · Três coisas para segunda-feira + frase final — Escuro */
export function S33Encerramento() {
  const { eyebrow, cards, statement, thanks, logo, speakerPhoto, speakerName } = ENCERRAMENTO

  return (
    <Slide surface="dark" backdrop={<AuroraBackdrop anchor="bottom-right" />}>
      {/* Topo: as três coisas */}
      <Rise base={0.1}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Rise>
      <div className="mt-8 grid grid-cols-3 gap-grid">
        {cards.map((c, i) => (
          <Rise key={c.n} d={i} base={0.3} className="flex">
            <Card dense className="flex-1 gap-4">
              <Tag>{c.n}</Tag>
              <CardTitle>{c.title}</CardTitle>
              <CardBody text={c.body} className="text-body-sm" />
            </Card>
          </Rise>
        ))}
      </div>

      {/* Meio: a frase final, centralizada entre os cards e o rodapé */}
      <div className="my-auto py-10">
        <RevealHeadline
          as="p"
          parts={toParts(statement)}
          className="text-h2 font-semibold text-on-dark"
          highlightClassName="text-accent-on-dark"
          delay={1}
          gap={0.05}
        />
      </div>

      {/* Rodapé: assinatura */}
      <Rise base={2.2} className="flex items-center gap-6 border-t border-on-dark/15 pt-8">
        <Avatar src={speakerPhoto} alt={speakerName} size={64} />
        <p className="text-body-sm text-on-dark/70">{thanks}</p>
        <img src={logo.src} alt={logo.alt} className="ml-auto h-[72px] w-auto" />
      </Rise>
    </Slide>
  )
}
