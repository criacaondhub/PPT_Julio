import type { HeadlinePart } from '@/lib/headline'

/*
 * Endereço publicado (ver docker-compose.yml). A apresentação não tem formulário, WhatsApp
 * nem contato, então os campos do modelo de landing page (FORM_ENDPOINT, WHATSAPP_URL,
 * CONTACT_*) não se aplicam e foram removidos na revisão do Agente 3.
 */
export const CONFIG = {
  DOMAIN: 'https://novadimensaohub.com.br/proposta-julio-plano2027/',
} as const

/*
 * Conteúdo dos slides — literal de referencias/palestra-plano-2027-julio-lara.html.
 * Marcação: **negrito** (= <b> do original) · ==destaque== (= laranja do original) · \n (= <br>).
 * Notas do apresentador ficam em ./notes.ts (geradas do mesmo arquivo).
 */
export { NOTES, SLIDE_IDS, type SlideId } from './notes'

export const DECK = {
  title: 'Como aumentar sua taxa de conversão — Plano 2027',
  /** Dica de atalhos que aparece ao abrir e some sozinha */
  hint: '← → navegar · F tela cheia · N notas',
} as const

/** Selo dos slides que a plateia pode fotografar (17, 19, 25, 26, 27). */
export const PHOTO_SEAL = {
  label: 'Pode tirar foto',
} as const

const SPEAKER = {
  name: 'Julio Lara',
  role: 'CEO e fundador da Nova Dimensão',
  handle: '@_juliolara',
} as const

export const LOGO = {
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
  speaker: { ...SPEAKER, photo: 'assets/julio-lara.webp' },
} as const

/* ── 02 · maos ──────────────────────────────────────────── */
export const MAOS = {
  title: 'Abaixe a mão quando você\nnão souber a resposta exata.',
  questions: [
    'Quantos leads chegaram na sua clínica no mês passado?',
    'Quantos viraram consulta **realizada**, e não só marcada?',
    'Quantos fecharam o protocolo/serviço depois da consulta?',
    'Por que você perdeu cada um dos outros?',
  ],
  final: 'Quem ainda está\ncom a mão levantada?',
} as const

/* ── 03 · quem-sou ──────────────────────────────────────── */
export const QUEM_SOU = {
  photo: {
    src: 'assets/julio-lara-palco.jpg',
    alt: 'Julio Lara, de terno escuro e camisa branca, diante de uma cortina escura',
  },
  name: SPEAKER.name,
  lead: `${SPEAKER.role} · ${SPEAKER.handle}`,
  bio: [
    '**11 anos de comercial:** fechei o meu primeiro negócio aos 18 e não parei mais.',
    '**De micro a multinacional:** já fechei negócio com empresas de todos os portes.',
    '**Mais de R$ 100 milhões** em vendas geradas, direta e indiretamente.',
    '**Vendedor e gestor de vendas,** apaixonado por vender.',
  ],
  nd: '**Nova Dimensão:** um hub de marketing, vendas e tecnologia. Não uma agência.',
  stats: [
    { value: '8 anos', label: 'de mercado' },
    { value: '+350', label: 'negócios atendidos' },
    { value: '+30', label: 'empresas da saúde' },
    { value: '30', label: 'pessoas no time' },
  ],
  clientsLabel: 'Já fechei negócio com',
  // Logos em branco sobre o fundo escuro. `mono`: o arquivo é colorido e recebe filtro para branco.
  // Makita usa uma cópia sem a caixa vermelha (makita-logo-branco.svg); Vetnil já é branco.
  // `height`: altura em px do palco, ajustada para os quatro terem o mesmo peso visual.
  clients: [
    { name: 'Grupo Carrefour Brasil', logo: 'assets/carrefour-logo-1.svg', height: 56, mono: true },
    { name: 'Makita', logo: 'assets/makita-logo-branco.svg', height: 32, mono: false, offsetY: -2 },
    { name: 'Vetnil', logo: 'assets/Vetnil_idIeOavBCd_0.png', height: 28, mono: false },
    { name: 'Qiagen', logo: 'assets/Qiagen_Logo.svg', height: 56, mono: true },
  ],
  experts: [
    { name: 'Dr. Gustavo Sá', photo: 'assets/gustavo-sa-anfitriao.webp' },
    { name: 'Dr. Rafael\nUltramar', photo: 'assets/rafael-ultramar.jpg' },
    { name: 'El Professor\nda Oratória', photo: 'assets/el-professor-oratoria.jpg' },
    { name: 'Marcelo\nToledo', photo: 'assets/marcelo-toledo.jpg' },
  ],
} as const

/* ── 04 · definicao ─────────────────────────────────────── */
export const DEFINICAO = {
  title: 'Uma venda não é passar o cartão.',
  cards: [
    { tag: 'Começa', title: 'Quando o lead manda a primeira mensagem', body: '“Oi, quanto custa a consulta?”' },
    {
      tag: 'Passa por',
      title: 'Resposta, qualificação, agendamento, comparecimento, consulta e follow-up',
      body: 'Cada etapa pode perder o paciente.',
    },
    { tag: 'Termina', title: 'Quando o paciente paga', body: 'Antes disso, é oportunidade. Não é venda.', focus: true },
  ],
} as const

/* ── 05–07 · dados ──────────────────────────────────────── */
export const DADO_WHATSAPP = {
  eyebrow: 'O que os dados dizem · 1',
  title: 'A venda da clínica acontece no WhatsApp.',
  stats: [
    { value: '87%', text: 'das clínicas agendam consultas pelo WhatsApp' },
    { value: '86%', text: 'confirmam pelo mesmo canal, muitas vezes de forma manual' },
    { value: '97%', text: 'dos usuários brasileiros abrem o WhatsApp ao menos uma vez por dia' },
  ],
  source:
    'Fontes: Doctoralia/Feegow, Panorama das Clínicas e Hospitais 2026 (639 gestores) · Opinion Box, jun/2025 (1.126 usuários)',
} as const

export const DADO_JORNADA = {
  eyebrow: 'O que os dados dizem · 2',
  title: 'As clínicas investem para atrair.\nPoucas olham o que acontece depois.',
  stats: [
    { value: '75%', text: 'das clínicas investem em anúncios pagos' },
    { value: '67%', text: 'nunca mapearam a jornada do paciente' },
    { value: '24%', text: 'operam com estratégia estruturada de conversão (Panorama 2025)' },
  ],
  source: 'Fontes: Doctoralia e Feegow, Panorama das Clínicas e Hospitais 2026 e 2025',
} as const

export const DADO_VELOCIDADE = {
  eyebrow: 'O que os dados dizem · 3',
  title: 'Quem responde primeiro, leva.',
  stats: [
    { value: '12%', text: 'das empresas brasileiras respondem o primeiro contato em menos de 10 minutos' },
    { value: '33%', text: 'demoram algumas horas para responder' },
    { value: '21×', text: 'mais chance de qualificar um lead respondido em 5 minutos do que em 30' },
  ],
  source: 'Fontes: Ramper, 1.900+ empresas brasileiras (2022) · HBR/InsideSales, estudo clássico de tempo de resposta',
} as const

/* ── 08 · crm ───────────────────────────────────────────── */
export const CRM = {
  title: 'WhatsApp é canal. Não é CRM.',
  stages: [
    {
      name: 'Novo lead',
      meta: '100 pacientes',
      count: 100,
      deals: [
        { name: 'Carla S.', channel: 'Instagram', time: 'hoje' },
        { name: 'Rui M.', channel: 'Google', time: 'hoje' },
        { name: 'Bianca L.', channel: 'Indicação', time: 'há 1 dia' },
      ],
    },
    {
      name: 'Em contato',
      meta: '60 pacientes',
      count: 60,
      deals: [
        { name: 'Marcos T.', channel: 'Anúncio', time: 'há 9 dias', alert: true },
        { name: 'Helena P.', channel: 'Instagram', time: 'há 2 dias' },
        { name: 'Diego A.', channel: 'Google', time: 'há 1 dia' },
      ],
    },
    {
      name: 'Qualificado',
      meta: '40 pacientes',
      count: 40,
      deals: [
        { name: 'Marina C.', channel: 'Indicação', time: 'há 1 dia' },
        { name: 'Paulo R.', channel: 'Anúncio', time: 'há 3 dias' },
        { name: 'Júlia F.', channel: 'Instagram', time: 'há 8 dias', alert: true },
      ],
    },
    {
      name: 'Agendado',
      meta: '30 pacientes',
      count: 30,
      deals: [
        { name: 'Ana B.', channel: 'Indicação', time: 'qui, 10h' },
        { name: 'Lucas V.', channel: 'Google', time: 'sex, 16h' },
      ],
    },
    {
      name: 'Compareceu',
      meta: '24 pacientes',
      count: 24,
      deals: [
        { name: 'João N.', channel: 'Anúncio', time: 'ontem' },
        { name: 'Sofia G.', channel: 'Indicação', time: 'há 2 dias' },
      ],
    },
    {
      name: 'Negociação',
      meta: '14 pacientes',
      count: 14,
      deals: [
        { name: 'Paula D.', channel: 'Vou pensar', time: 'há 15 dias', alert: true },
        { name: 'Renato L.', channel: 'Proposta', time: 'há 1 dia' },
      ],
    },
    {
      name: 'Fechado',
      meta: '10 pacientes',
      count: 10,
      deals: [{ name: 'Lia M.', channel: 'Protocolo', time: 'hoje', done: true }],
    },
  ],
  rulesLabel: 'O que deveria acontecer em cada etapa',
  rules: [
    'Responder em até 5 minutos',
    '10 touchpoints antes de desistir',
    'Ficha de passagem preenchida',
    'Confirmar na véspera e no dia',
    'Médico indica o protocolo',
    'Descobrir o que é o “vou pensar”',
    'Pedir indicação e agendar retorno',
  ],
} as const

/* ── 09 · processo ──────────────────────────────────────── */
export const PROCESSO = {
  eyebrow: 'O processo comercial de uma clínica',
  title: 'Onde o seu paciente está parando?',
  flow: [
    { title: 'Chegada', body: 'Busca, Instagram, anúncio, indicação. **Tema do Dani**', marketing: true },
    { title: 'Primeiro contato', body: 'Quem atende e em quanto tempo' },
    { title: 'Registro', body: 'Caderno, WhatsApp ou CRM?' },
    { title: 'Agendamento', body: 'O paciente marca?' },
    { title: 'Consulta', body: 'O paciente aparece?' },
    { title: 'Fechamento', body: 'Quem fala o preço e como' },
  ],
  daniPhoto: 'assets/daniel-lara.webp',
  daniName: 'Daniel Lara',
  leakLabel: 'Onde o dinheiro vaza',
  leaks: [
    { title: 'O contato fica esquecido', body: 'Sem retorno depois da primeira conversa.' },
    { title: 'O paciente não aparece', body: '34% das clínicas têm falta acima de 11%.' },
    { title: '“Vou pensar” e some', body: 'Sem follow-up, sem retorno, sem recompra.' },
  ],
  source: 'Fonte da taxa de faltas: Doctoralia/Feegow, Panorama das Clínicas e Hospitais 2026',
} as const

/* ── 10–12 · contas ─────────────────────────────────────── */
type EqItem = { value: string; label: string; at: number; emphasis?: boolean } | { op: string; at: number }

export const CONTA_1 = {
  kicker: 'Vamos fazer uma conta.',
  title: 'Quanto dinheiro está parado\nno seu WhatsApp/CRM?',
  rows: [
    [
      { value: 'R$ 5.000', label: 'por mês em anúncio', at: 2 },
      { op: '÷', at: 3 },
      { value: 'R$ 50', label: 'custo por lead', at: 3 },
      { op: '=', at: 4 },
      { value: '100', label: 'leads por mês', at: 4 },
    ],
    [
      { value: '10%', label: 'fecham', at: 5 },
      { op: '=', at: 6 },
      { value: '10', label: 'pacientes', at: 6 },
    ],
    [
      { value: '90', label: 'leads não fecham', at: 7, emphasis: true },
      { op: '×', at: 8 },
      { value: 'R$ 50', label: 'cada um', at: 8 },
      { op: '=', at: 9 },
      { value: 'R$ 4.500', label: 'por mês, parados no WhatsApp', at: 9, emphasis: true },
    ],
  ] satisfies readonly (readonly EqItem[])[],
} as const

export const CONTA_2 = {
  eyebrow: 'Em 10 meses',
  lines: [
    { value: '900', text: ' contatos parados.' },
    { value: 'R$ 45.000', text: ' investidos.' },
  ],
  lead: 'Esse dinheiro não está com o marketing.\nEstá no WhatsApp da sua secretária, e ela não sabe disso.',
} as const

export const CONTA_3 = {
  eyebrow: 'E se essa base fosse trabalhada?',
  title: 'Reativar a base é vender\nsem comprar lead novo.',
  stats: [
    { value: '1%', text: '**9 novos pacientes.** Quase um mês inteiro de vendas, no ritmo de hoje.' },
    { value: '5%', text: '**45 novos pacientes.** Quatro meses e meio de vendas.' },
  ],
  leads: [
    'Antes de dizer que o tráfego não funciona, olhe para a sua base.',
    'Dados organizados são o ativo mais barato da clínica.',
  ],
} as const

/* ── 13 · duas-etapas ───────────────────────────────────── */
export const DUAS_ETAPAS = {
  eyebrow: 'Como uma venda de serviço acontece',
  title: 'Toda venda tem duas etapas.',
  cards: [
    {
      tag: 'Etapa 1 · Qualificação',
      title: 'É um diagnóstico.',
      body: 'Entender quem é esse paciente, o que ele busca e se o médico resolve o problema dele. E garantir que ele chegue: marcar, confirmar e responder pelo no-show.',
      owner: '**Responsável:** secretária ou time de pré-venda',
    },
    {
      tag: 'Etapa 2 · Conversão',
      title: 'É encantamento e decisão.',
      body: 'Mostrar o caminho, gerar confiança e conduzir o paciente até o “sim”.',
      owner: '**Responsável:** o médico',
      focus: true,
    },
  ],
} as const

/* ── 14 · tirar-pedido ──────────────────────────────────── */
export const TIRAR_PEDIDO = {
  eyebrow: 'O erro mais comum',
  line1: 'Secretária sem treinamento não vende.',
  line2: 'Tira pedido.',
  lead: 'Ela agenda quem já queria comprar, quem já tinha dinheiro e quem respondeu na hora.\nTodo o resto fica parado no WhatsApp.',
} as const

/* ── 15 · criterios ─────────────────────────────────────── */
export const CRITERIOS = {
  eyebrow: 'Etapa 1 · Qualificação',
  title: 'O que a secretária precisa\ndescobrir antes da consulta.',
  cards: [
    { title: 'Ele só busca preço?', body: 'Preço é o principal critério de decisão dele?' },
    { title: 'Já passou por outros médicos?', body: 'O que fez, com quem, e por que não resolveu?' },
    { title: 'Está conversando com outros agora?', body: 'Com quem você está sendo comparado?' },
    { title: 'Tem estimativa de investimento?', body: 'Sabe o seu posicionamento? Sabe que você não é o mais barato?' },
    { title: 'Quem decide junto?', body: 'O cônjuge, a família? Essa pessoa vem na consulta?' },
    { title: 'Como chegou até você?', body: 'Indicação, Instagram, anúncio. O quanto já confia em você?' },
  ],
} as const

/* ── 16–17 · SPIN e BANT ────────────────────────────────── */
export const ANAMNESE = {
  title: 'SPIN: a anamnese da venda.',
  lead: 'Uma metodologia de vendas usada no mundo inteiro,\ncom a mesma lógica que você já usa na consulta.',
  letters: [
    { letter: 'S', title: 'Situação', sub: 'Na anamnese: história atual', text: '“Como está hoje? Já fez algum tratamento para isso?”' },
    { letter: 'P', title: 'Problema', sub: 'Na anamnese: queixa principal', text: '“O que mais te incomoda nisso?”' },
    { letter: 'I', title: 'Implicação', sub: 'Na anamnese: repercussões', text: '“O que isso já te custou? E se continuar assim?”' },
    { letter: 'N', title: 'Necessidade', sub: 'Na anamnese: expectativa', text: '“O que seria um bom resultado? Para quando?”' },
  ],
} as const

export const FICHA = {
  title: 'Ficha de passagem:\no BANT da clínica.',
  lead: 'Antes de cada consulta, a secretária entrega ao médico\no resumo do SPIN e estas quatro respostas.',
  letters: [
    { letter: 'B', title: 'Investimento', sub: 'Budget', text: 'Sabe o seu posicionamento? Tem uma estimativa? Comparou com quem?' },
    { letter: 'A', title: 'Autoridade', sub: 'Quem decide e quanto confia', text: 'Quem decide junto? Por que buscou você e o quanto já confia em você?' },
    { letter: 'N', title: 'Necessidade', sub: 'A mesma do SPIN', text: 'A dor que ele quer resolver e o resultado que espera.' },
    { letter: 'T', title: 'Timing', sub: 'Urgência', text: 'Para quando ele quer resolver? O que acontece se esperar?' },
  ],
} as const

/* ── 18–19 · no-show e confirmação ──────────────────────── */
export const NO_SHOW = {
  eyebrow: 'Pré-venda · comparecimento',
  title: 'Quanto custa o paciente que não aparece?',
  row1: [
    { value: 'R$ 5.000', label: 'em anúncio' },
    { op: '÷' },
    { value: '50', label: 'consultas marcadas' },
    { op: '=' },
    { value: 'R$ 100', label: 'por consulta marcada' },
  ],
  row2: [
    { value: '10', label: 'não apareceram', emphasis: true },
    { op: '×' },
    { value: 'R$ 100', label: 'cada' },
    { op: '=' },
    { value: 'R$ 1.000', label: 'por mês, em cadeira vazia', emphasis: true },
  ],
  cards: [
    { title: 'Lembrete', body: 'Um dia antes e no dia da consulta.' },
    { title: 'Sinal', body: 'Se o no-show é alto, ou se você é high ticket.' },
    { title: 'Dono', body: 'No-show é responsabilidade de quem conduz o comercial.', focus: true },
  ],
} as const

export const CONFIRMACAO = {
  title: 'As mensagens que fazem\no paciente aparecer.',
  // Texto literal do original, sem as aspas externas (viram balões de mensagem).
  messages: [
    {
      label: 'Ao agendar',
      text: 'Ana, sua consulta com o Dr. Paulo está confirmada para quinta, às 10h. Ele reservou esse horário para você. Qualquer imprevisto, me avisa por aqui.',
    },
    { label: 'Um dia antes', text: 'Oi, Ana! Amanhã, às 10h, é a sua consulta com o Dr. Paulo. Posso confirmar a sua presença?' },
    { label: 'No dia', text: 'Bom dia, Ana! Te esperamos hoje às 10h. O endereço é [endereço]. Até daqui a pouco!' },
  ],
} as const

/* ── 20 · modelo ────────────────────────────────────────── */
export const MODELO = {
  eyebrow: 'O modelo',
  title: 'A venda da clínica, de ponta a ponta.',
  cards: [
    { tag: '1 · Demanda', title: 'Marketing', role: 'Tema do Dani, à tarde', items: ['Conteúdo', 'Tráfego pago', 'Indicação'], dani: true },
    {
      tag: '2 · Pré-venda',
      title: 'Secretária ou SDR',
      role: 'Coloca o paciente certo na cadeira',
      items: ['Responde em 5 minutos', 'Qualifica com a ficha', 'Agenda, confirma, faz follow-up'],
    },
    {
      tag: '3 · Venda',
      title: 'Médico, o closer',
      role: 'Convence e conduz até o “sim”',
      items: ['Anamnese e autoridade', 'Indica o protocolo', 'Gerente apresenta o investimento (opcional)'],
      focus: true,
    },
    {
      tag: '4 · Pós-venda',
      title: 'Time da clínica',
      role: 'Faz o paciente voltar e indicar',
      items: ['Pede indicação no fechamento', 'Retorno e manutenção', 'Paciente vira embaixador'],
    },
  ],
  daniPhoto: 'assets/daniel-lara.webp',
  daniName: 'Daniel Lara',
  /** Descrição do diagrama dos laços para leitores de tela */
  loopsLabel:
    'Dois laços de retorno: a reativação leva os perdidos da venda de volta para a pré-venda; a indicação leva o paciente que fechou de volta para a demanda',
  loopReativacao: '**5 · Reativação:** os perdidos voltam com a cadência de cada motivo',
  loopIndicacao: '**Indicação:** quem fechou indica, e a demanda volta qualificada',
} as const

/* ── 21–23 · "vou pensar" e provocação ──────────────────── */
export const VOU_PENSAR_MAOS = {
  eyebrow: 'Mais uma vez, mão levantada',
  first: 'Quem ouviu “vou pensar” de um paciente esta semana?',
  second: 'E quem sabe exatamente o que ele foi pensar?',
} as const

export const VOU_PENSAR = {
  title: '“Vou pensar.” Pensar em quê?',
  cards: [
    { title: 'Se é o momento', body: '“Faz sentido começar agora, ou tem algo que te faz esperar?”' },
    { title: 'Se cabe no bolso', body: '“O investimento ficou fora do que você imaginava?”' },
    { title: 'Se é o que buscava', body: '“Isso resolve o que você me contou que mais incomoda?”' },
    { title: 'Se está pronto para o pós', body: '“Ficou alguma dúvida sobre a recuperação ou a rotina?”' },
  ],
  panel: {
    title: 'E se for o preço?',
    quote: '“Achei que o investimento era menor.”',
    steps: [
      '“Menor quanto? Onde você viu esse valor? Com quem?”',
      '“E o que estava incluído nesse valor?”',
      'Volte para a dor que ele contou na anamnese.',
      'Condição e parcelamento dentro da política comercial. Acima disso, consulta o médico.',
    ],
  },
  key: '**A pergunta-chave:** “Claro. Para eu te ajudar a pensar:\no que exatamente você quer pensar?”',
} as const

export const PROVOCACAO = {
  eyebrow: 'Uma pergunta para a sala',
  first: 'Quantas mensagens\nvocê recebeu hoje?',
  second: 'E quantas ligações?',
  lead: 'No WhatsApp, a clínica disputa atenção com a família, o sócio e os grupos.\nNo telefone, quase ninguém está disputando.',
  // Pilha decorativa de notificações (rótulos tirados da própria frase acima)
  notifications: ['Família', 'Sócio', 'Grupos', 'Família', 'Grupos'],
  notificationText: 'Nova mensagem',
} as const

/* ── 24–26 · touchpoints, cadência, roteiro ─────────────── */
export const TOUCHPOINT = {
  eyebrow: 'Touchpoints',
  title: 'Touchpoint não é mensagem.\nÉ ponto de contato.',
  cards: [
    {
      tag: 'O que a maioria faz',
      title: 'Três mensagens, e descarta',
      body: 'Sem resposta, conclui que o lead era ruim. Na verdade, ninguém tentou de outro jeito.',
      variant: 'alert',
    },
    {
      tag: 'O que funciona',
      title: 'Canais diferentes, em dias diferentes',
      body: 'Mensagem, ligação, áudio, e-mail. Cada contato é uma nova chance de ser visto.',
      variant: 'focus',
    },
  ],
  lead: 'Ligação funciona quando o paciente sabe quem liga:\navise antes e ligue do número da clínica ou pelo WhatsApp.',
  source: '55% dos brasileiros dizem não atender mais números desconhecidos (Sherlock Communications, 2024)',
} as const

export type Channel = 'whatsapp' | 'call' | 'email'

export const CADENCIA = {
  title: 'Cadência de 10 dias, ==10 touchpoints==.',
  days: ['Dia 1', 'Dia 2', 'Dia 3', 'Dia 5', 'Dia 6', 'Dia 10'],
  channelLabel: { whatsapp: 'WhatsApp', call: 'Ligação', email: 'E-mail' },
  rows: [
    {
      label: '1º contato do dia',
      cells: [{ ch: 'whatsapp' }, { ch: 'whatsapp' }, { ch: 'call' }, { ch: 'email' }, { ch: 'call' }, { ch: 'call' }],
    },
    {
      label: '2º contato do dia',
      cells: [{ ch: 'call' }, null, null, { ch: 'whatsapp' }, { ch: 'whatsapp' }, { ch: 'whatsapp', label: 'Despedida' }],
    },
  ] satisfies readonly { label: string; cells: readonly ({ ch: Channel; label?: string } | null)[] }[],
  legend: [
    { ch: 'whatsapp', label: 'Mensagem no WhatsApp' },
    { ch: 'call', label: 'Ligação' },
    { ch: 'email', label: 'E-mail' },
  ] satisfies readonly { ch: Channel; label: string }[],
  lead: 'Cadência = dia + canal + o que dizer.\nSem resposta no dia 10? O paciente vai para a base, com o motivo registrado.',
} as const

export const ROTEIRO = {
  title: 'Roteiro de ligação: depois do “alô”.',
  steps: [
    { title: 'Abertura', text: '“Oi, Ana? Aqui é a Júlia, da clínica do Dr. Paulo. Você chamou a gente sobre o acompanhamento. Tem dois minutinhos?”' },
    { title: 'Contexto', text: '“Quero entender melhor o seu caso para te orientar do jeito certo.”' },
    { title: 'Anamnese', text: '“O que te fez procurar agora? Já tentou algo antes? O que seria um bom resultado para você?”' },
    { title: 'Conexão', text: '“É exatamente o tipo de caso que o Dr. Paulo acompanha. Na consulta, ele vai…”' },
    { title: 'Convite', text: '“Tenho quinta às 10h ou sexta às 16h. Qual fica melhor para você?”' },
    { title: 'Se não fechar', text: '“Combinado. Te mando os horários por mensagem e te chamo na quinta para confirmar.” Registrar no CRM.' },
  ],
} as const

/* ── 27 · motivos-perda ─────────────────────────────────── */
export const MOTIVOS_PERDA = {
  title: 'Desqualificado é só um\ndos motivos de perda.',
  // Mensagens: texto literal do original, sem as aspas externas (viram balões).
  reasons: [
    { title: 'Sem contato', when: 'Em 30 a 60 dias', message: 'Oi, Ana! A gente acabou perdendo o contato. O acompanhamento ainda faz sentido para você?' },
    { title: 'Não é prioridade agora', when: 'Na data combinada', message: 'Oi, Ana! Você disse que março seria melhor. Quer que eu reserve um horário?' },
    { title: 'Sem investimento agora', when: 'Em 60 a 90 dias', message: 'Oi, Ana! Temos uma nova condição para o acompanhamento. Posso te explicar?' },
    { title: 'Fechou com outro', when: 'Em 6 meses', action: 'Só relacionamento, sem insistência.' },
    { title: 'Fora do perfil', when: 'Não reativar', action: 'Encaminhar para quem resolve.', stop: true },
  ],
  source: 'Prazos sugeridos: ajuste à realidade e ao ciclo de cada tratamento. Nomes e meses são de exemplo.',
} as const

/* ── 28–31 · gestão ─────────────────────────────────────── */
export const CURSO_IGUAL = {
  title: '“Mandei a secretária para um curso,\ne ela voltou igual.”',
  lead: 'Ela voltou igual porque ninguém criou o processo,\nnem auditou se ele é seguido.\n**Isso é responsabilidade sua.**',
  cards: [
    { title: 'Processo escrito', body: 'Etapas, critérios de qualificação e roteiros.' },
    { title: 'Rotina diária', body: 'As tarefas do dia no CRM: quem responder, quem ligar.' },
    { title: 'Role play', body: 'Treinar as objeções antes de ouvir do paciente.' },
    { title: 'Cliente oculto', body: 'Alguém de fora testa o atendimento de verdade.', focus: true },
  ],
  partners:
    '**Não tem tempo para isso?** Conte com parceiros: agência, serviço de implementação comercial e acompanhamento, consultoria ou mentoria. Mas a gestão continua sendo sua.',
} as const

export const NUMEROS = {
  eyebrow: 'Gestão · números',
  title: 'Os números que você olha.\nE os que deveria olhar.',
  left: {
    tag: 'O que quase todo médico olha',
    items: ['Faturamento do mês', 'Se a agenda está cheia', 'Consultas marcadas', '“O marketing trouxe lead?”'],
  },
  right: {
    tag: 'O que deveria olhar',
    items: [
      'Leads por canal (indicação também), e quantos tiveram conversa',
      'Consultas **realizadas**, não marcadas',
      'Fechamentos por consulta realizada',
      'Pacientes parados em “vou pensar” e sem resposta',
      'Perdidos, por motivo',
      'Ticket médio e custo por venda (CAC)',
    ],
  },
} as const

export const MULTIPLICA = {
  eyebrow: 'Gestão · por que olhar cada etapa',
  title: 'Melhore 10% em cada etapa, e não em uma só.',
  steps: [
    { title: 'Lead → conversa', gain: '+10%' },
    { title: 'Conversa → consulta marcada', gain: '+10%' },
    { title: 'Marcada → realizada', gain: '+10%' },
    { title: 'Realizada → fechada', gain: '+10%' },
  ],
  product: { value: '1,1 × 1,1 × 1,1 × 1,1', label: 'as etapas se multiplicam' },
  result: { value: '+46%', label: 'em vendas, com a mesma verba de marketing' },
} as const

export const AUTOMACAO = {
  eyebrow: 'CRM, automação e IA',
  title: 'Semiautomatize. Quem conduz é gente.',
  left: {
    tag: 'Pode automatizar',
    items: [
      'A primeira mensagem',
      'Lembrete e confirmação ao marcar a consulta',
      'O avanço do paciente no CRM conforme a conversa',
      'Preencher o CRM com o que foi dito no WhatsApp',
      'Um resumo do funil no seu WhatsApp ou num painel',
    ],
  },
  right: {
    tag: 'Continua humano',
    items: ['A conversa de qualificação, com roteiros', 'A ligação', 'O fechamento'],
  },
  lead: 'Dado sem ação é só dado.\nE ele só é confiável se o CRM estiver atualizado: auditar isso é papel seu.',
} as const

/* ── 32–33 · fechamento ─────────────────────────────────── */
export const NETWORKING = {
  eyebrow: 'Uma última provocação',
  title: 'Onde vocês vão buscar isso depois de hoje?',
  cards: [
    {
      tag: 'Sozinho',
      title: 'Livro, curso, tentativa e erro',
      body: 'Você aprende o conceito e descobre na prática, com o seu dinheiro, o que não funciona.',
    },
    {
      tag: 'Com quem já chegou lá',
      title: 'Benchmark e troca entre médicos',
      body: 'Ver como funciona o comercial de uma clínica que vende caro, trocar roteiros e números, aprender com quem já faz, como o Gustavo.',
      focus: true,
    },
  ],
  lead: 'O que vocês ouviram aqui em 40 minutos, outros médicos já aplicam todos os dias.',
  photo: { src: 'assets/gustavo-sa-consultorio.webp', alt: 'Dr. Gustavo Sá no consultório' },
} as const

export const ENCERRAMENTO = {
  eyebrow: 'Três coisas para segunda-feira',
  cards: [
    { n: '1', title: 'Qualifique antes de falar do protocolo', body: 'A anamnese vem antes da conduta.' },
    { n: '2', title: 'Descubra o que é o “vou pensar”', body: 'E trate na hora, com a pergunta certa.' },
    { n: '3', title: 'Nenhum perdido sem motivo', body: 'Cada motivo tem a sua cadência de reativação.' },
  ],
  statement: 'A venda começa no “oi”\ne termina no pagamento.\n==O meio é responsabilidade de vocês.==',
  thanks: `Obrigado · ${SPEAKER.name} · ${SPEAKER.role} · ${SPEAKER.handle}`,
  logo: LOGO.onDark,
  speakerPhoto: 'assets/julio-lara.webp',
  speakerName: SPEAKER.name,
} as const
