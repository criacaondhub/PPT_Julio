// Notas do apresentador — extraídas literalmente de referencias/palestra-plano-2027-julio-lara.html
// (um <aside> por slide). Exibidas no painel da tecla N.

export const SLIDE_IDS = [
  'cover',
  'maos',
  'quem-sou',
  'definicao',
  'dado-whatsapp',
  'dado-jornada',
  'dado-velocidade',
  'crm',
  'processo',
  'conta-1',
  'conta-2',
  'conta-3',
  'duas-etapas',
  'tirar-pedido',
  'criterios',
  'anamnese',
  'ficha',
  'no-show',
  'confirmacao',
  'modelo',
  'vou-pensar-maos',
  'vou-pensar',
  'provocacao',
  'touchpoint',
  'cadencia',
  'roteiro',
  'motivos-perda',
  'curso-igual',
  'numeros',
  'multiplica',
  'automacao',
  'networking',
  'encerramento',
] as const

export type SlideId = (typeof SLIDE_IDS)[number]

export const NOTES: Record<SlideId, string> = {
  'cover': `[ABERTURA] Entrar com energia. Não ler o título: ir direto para a dinâmica das mãos.

Tempo total: núcleo de cerca de 40 min, no máximo 45. Slides marcados como EXTENSÃO nas notas podem ser pulados se o cronograma estiver atrasado (o Alisson entra logo depois e o almoço vem em seguida).`,

  'maos': `[ABERTURA · 2 min] Abrir com energia, antes de qualquer apresentação pessoal.

Gancho com a palestra anterior: “O Rafa acabou de mostrar como cobrar caro em meio a tanta concorrência. Mas, para vender caro, você precisa saber vender. E eu quero começar vendo se vocês sabem como está a venda de vocês.”

“Todo mundo de mão levantada. Todo mundo. Agora eu vou fazer quatro perguntas. Quando você não souber a resposta exata, com um número, abaixa a mão.”

(clique) “Quantos leads chegaram na sua clínica no mês passado? Número, não ‘uns cem’.”
(clique) “Quantos viraram consulta realizada? Não marcada: realizada.”
(clique) “Desses, quantos fecharam o protocolo ou o serviço depois da consulta?”
(clique) “E por que você perdeu cada um dos outros?”

(clique) Olhar a sala. “Quem ainda está com a mão levantada?” Pausa.

“Ninguém, ou quase ninguém. E isso não é um problema de marketing. É que vocês não enxergam a própria venda. Nos próximos minutos, eu vou mostrar onde está o dinheiro que vocês já pagaram e estão deixando escapar.”`,

  'quem-sou': `[ABERTURA · 1 min 30] Apresentação curta, sem ler o slide.

“Eu sou o Júlio, CEO e fundador da Nova Dimensão. Mas antes de ser CEO, eu sou vendedor. Fechei o meu primeiro negócio aos 18 anos e, de lá para cá, são 11 anos de comercial. Já fechei negócio de micro empresa a multinacional, e já gerei mais de R$ 100 milhões em vendas, direta e indiretamente.”

“E eu quero tirar um mito da cabeça de vocês: vendas não é dom. É uma habilidade treinável. Assim como quem vai todo dia para a academia fica mais forte, quem treina vendas todo dia vende melhor. Isso vale para a sua secretária, e vale para vocês.”

“A Nova Dimensão é um hub de marketing, vendas e tecnologia, com mais de 30 empresas da área da saúde. Trabalhamos com experts como o Gustavo, o Rafa, o El Professor da Oratória e o Marcelo Toledo. Ou seja: eu vejo todos os dias o que acontece com o lead depois que ele chega na clínica. E é disso que eu vou falar.”

Fotos do Gustavo e do Rafa: pendentes (estão com as iniciais).`,

  'definicao': `[1 min] “Quero combinar uma definição com vocês. Venda não é o momento de passar a maquininha. A venda começa no instante em que o lead manda a primeira mensagem, e só termina quando ele paga. Tudo o que acontece no meio é processo comercial: a resposta, a qualificação, o agendamento, o comparecimento, a consulta e o follow-up. E cada etapa desse meio pode perder o paciente.”

“Vocês não precisam trazer o paciente, nem responder o WhatsApp, nem passar o cartão. Mas vocês precisam saber o que acontece em cada uma dessas etapas.”`,

  'dado-whatsapp': `[1 min] Médico valoriza evidência, então os números vêm com fonte.

“Segundo o Panorama das Clínicas e Hospitais 2026, da Doctoralia com a Feegow, 87% das clínicas agendam pelo WhatsApp e 86% confirmam pelo WhatsApp, muitas vezes na mão. E praticamente todo brasileiro abre o WhatsApp todo dia.”

“Ou seja: o balcão das clínicas de vocês hoje é o WhatsApp. E quem está atrás desse balcão é a secretária.”`,

  'dado-jornada': `[1 min] “Três de cada quatro clínicas já colocam dinheiro em anúncio. Mas duas de cada três nunca desenharam o caminho que o paciente percorre depois que chega. No Panorama do ano anterior, só cerca de um quarto tinha uma estratégia estruturada de conversão.”

“Gerar demanda é fundamental. Médico precisa investir em conteúdo e em tráfego com uma agência. Médico não precisa prospectar. O Dani, meu sócio, vai aprofundar isso com vocês à tarde. Eu vou ficar com a parte que quase ninguém olha: o que acontece depois que o lead chega.”`,

  'dado-velocidade': `[EXTENSÃO · 1 min 30] “Uma pesquisa da Ramper com mais de 1.900 empresas brasileiras mostrou que só 12% respondem o primeiro contato em menos de dez minutos, e um terço demora horas. E o estudo mais replicado sobre o tema, publicado na Harvard Business Review, mostra que responder em 5 minutos dá cerca de 21 vezes mais chance de qualificar o lead do que responder em 30.”

Pergunta para a sala: “Quanto tempo a clínica de vocês leva para responder um ‘oi’ num sábado, às 11h45? Alguém sabe? Pois é: a maioria não sabe. E o que não é medido não é gerenciado.”

Observação para você: o estudo da HBR é antigo (2011). Apresente como “o estudo clássico, replicado desde então”. Os dados recentes de mercado são os da Ramper e os do Panorama.`,

  'crm': `[1 min 30] CRM aqui é a ferramenta de gestão comercial, não o Conselho Regional de Medicina (dá para brincar com isso).

“O WhatsApp é um canal de comunicação. Ele não é CRM. No WhatsApp, a conversa some na rolagem. No CRM, cada paciente é um card, e cada coluna é uma etapa da venda.”

“Olhem os números no topo de cada coluna: da esquerda para a direita, isso é o seu funil. Entraram 100, fecharam 10. Com o CRM, você vê exatamente em que coluna o paciente está parando, e sabe o que treinar.”

“Cada card mostra o paciente, de onde ele veio e há quanto tempo está parado. Os de borda laranja são o que acontece hoje na maioria das clínicas: o Marcos está há 9 dias sem ninguém chamar, e a Paula está no ‘vou pensar’ há 15 dias.”

“E embaixo está o que deveria acontecer em cada etapa: responder em 5 minutos, 10 touchpoints, ficha preenchida, confirmação na véspera e no dia, descobrir o que é o ‘vou pensar’ e, no fechado, pedir indicação. Quem sai do funil sai com motivo de perda. Daqui a pouco eu mostro o que fazer com cada um.”

Números e nomes são de exemplo. Não citar ferramentas pelo nome.`,

  'processo': `[2 min] “Este é o caminho de um paciente numa clínica. A chegada é marketing: busca, mapa, Instagram, anúncio. Isso o Dani aprofunda à tarde. Daqui para a direita, é comercial.”

Passar etapa por etapa com uma pergunta: “Quem atende e em quanto tempo? Onde fica registrado: num caderno, no WhatsApp ou num CRM? O paciente marca? Aparece? E no fechamento, quem fala o preço?”

(cliques) “E é aqui que o dinheiro vaza. Primeiro, o contato que fica esquecido depois da primeira conversa. Segundo, o paciente que marca e não aparece: um terço das clínicas convive com mais de 11% de faltas. Terceiro, o famoso ‘vou pensar’, que some e ninguém chama de novo.”

“Uma venda não é passar o cartão. Ela começa no ‘oi’ e acaba no pagamento. Cada caixinha dessas é um lugar onde vocês podem estar perdendo dinheiro, e a maioria não sabe em qual.”`,

  'conta-1': `[1 min 30] Cada clique mostra um número. Fazer a conta junto, devagar. Os números são um exemplo redondo: diga isso.

“Vamos fazer uma conta.” (clique) “Quanto dinheiro está parado no seu WhatsApp, ou no seu CRM?”

(clique) “Vamos supor uma clínica que investe R$ 5.000 por mês em anúncio.” (clique) “Com um custo por lead de R$ 50…” (clique) “…são 100 leads por mês.”

(clique) “Dessas 100 pessoas, a clínica fecha com 10%.” (clique) “Dez pacientes.”

(clique) “E os outros 90? Alguns não eram perfil, outros eram curiosos, outros pararam de responder, outros disseram que agora não faz sentido. Eles começaram uma jornada de compra, e em algum momento ela foi interrompida.” (clique) “90 leads vezes R$ 50…” (clique) “…são R$ 4.500 por mês que vocês pagaram e que estão parados no WhatsApp.”`,

  'conta-2': `[1 min] Pausa antes de falar. Deixar o número respirar.

“Em dez meses, são 900 contatos parados, que custaram R$ 45.000.”

“Normalmente, quem é cobrado por esse dinheiro é o marketing. ‘O lead não presta, o tráfego não funciona.’ Mas existe uma pessoa responsável por colocar o paciente na cadeira de vocês. Ela tem muito dinheiro parado na mão, e não enxerga, porque ninguém mostrou isso para ela. Quando alguém pega essa base para trabalhar, faz de qualquer jeito.”

“Se a sua secretária entendesse que aquela lista de contatos no WhatsApp custou R$ 45 mil, ela trataria esses contatos do mesmo jeito?”`,

  'conta-3': `[1 min 30] “Agora a parte boa. Se 1% desses 900 contatos parados voltasse com um trabalho de reativação (ligação, mensagem, um motivo novo para o paciente se interessar de novo), seriam 9 pacientes. Quase um mês inteiro de vendas, no ritmo de 10 por mês.”

“Se fossem 5%, seriam 45 pacientes: quatro meses e meio de vendas. Muitos desses contatos nem chegaram a ser respondidos direito. Outros responderam e foram esquecidos.”

Da sua experiência: “Na prática, a gente vê clínicas com a base bem classificada passarem até dois meses só trabalhando o comercial, sem depender de lead novo.”

“Dados e informação organizada são a melhor coisa que vocês podem ter. Marketing traz o lead; o Dani vai mostrar à tarde como trazer o lead certo. Mas o que o comercial faz com ele é responsabilidade de quem vende.”`,

  'duas-etapas': `[1 min] “Toda venda de serviço acontece basicamente em duas etapas: qualificação e conversão.”

“A qualificação é um diagnóstico. Não do problema clínico em profundidade, mas um diagnóstico para entender se você, médico, resolve o problema daquele paciente, e se ele está no momento de resolver. E é dela também marcar a consulta, fazer o paciente comparecer e responder pelo no-show.”

“A conversão é o encantamento e a decisão. E essa parte passa, sim, pela mão de vocês.”

“Quem faz cada uma dessas etapas na clínica de vocês hoje? Guardem a resposta.”`,

  'tirar-pedido': `[1 min] “Muitos de vocês contrataram uma secretária para cuidar da agenda e, com o tempo, colocaram ela para atender os pacientes no WhatsApp. Se ela não foi treinada e não tem cabeça de vendas, ela não vende. Ela tira pedido.”

“Ela marca consulta com quem já queria comprar de vocês, com quem já tinha dinheiro, com quem respondeu na hora. Isso não é venda. Venda é o que acontece com todos os outros: o que tinha dúvida, o que achou caro sem entender o valor, o que parou de responder. E esses ficam parados.”

“Quem atende o seu WhatsApp precisa ser uma caçadora de oportunidades, orientada e treinada para vender, e não só para atender e cuidar da agenda.”`,

  'criterios': `[QUALIFICAÇÃO · 1 min 30] “Qualificar não é perguntar o nome e marcar horário. A secretária precisa descobrir pelo menos seis coisas antes de o paciente sentar na frente de vocês.”

Passar os seis cards rapidamente, com ênfase em dois:
• “Ele só busca preço? Paciente que chega perguntando só o preço já está dando sinal. Se você não é o mais barato, talvez ele não seja o seu paciente, e tudo bem.”
• “Quem decide junto? Muitas vezes a decisão é do casal. Se quem decide não vem na consulta, o ‘vou pensar’ já está garantido.”

“Cada médico precisa definir os seus critérios de qualificação. Quem não define, recebe qualquer um na agenda.”`,

  'anamnese': `[2 min] Conceito-chave: usar a linguagem do médico.

“Vocês não prescrevem sem diagnóstico. Não existe conduta sem anamnese. Na venda é igual.”

“Existe uma metodologia de vendas chamada SPIN Selling, criada por Neil Rackham a partir de pesquisa com milhares de visitas de vendas. Ela é usada em vendas complexas no mundo inteiro. E ela é, basicamente, uma anamnese.”

“S de Situação, que é a história atual. P de Problema, a queixa principal. I de Implicação, as repercussões: é aqui que o paciente percebe o quanto aquilo dói e o quanto ele quer resolver. E N de Necessidade, a expectativa: o que seria um bom resultado, e para quando.”

“A Implicação é a pergunta que quase ninguém faz, e é a que gera urgência.”

Observação: nos EUA, dentistas e cirurgiões usam o SPIN na apresentação de plano de tratamento (“case acceptance”). Não há uma versão brasileira específica para medicina, então esta adaptação é sua.`,

  'ficha': `[1 min 30] Presente para foto.

“É assim que eu trabalho com os meus SDRs: todo lead que chega para o closer vem com um resumo. No caso de vocês, o closer é o médico.”

“A secretária faz o SPIN na conversa e, antes da consulta, entrega ao médico o resumo e mais quatro respostas. É o BANT, outra metodologia de qualificação, adaptada para a clínica.”

“B de Budget, que aqui é investimento: ele sabe o seu posicionamento? Tem uma estimativa? Está comparando com quem?”
“A de Autoridade. Em vendas, é quem decide. Na clínica, é também o quanto esse paciente já confia em você: por que ele te buscou, como chegou até você. Às vezes quem decide é o casal, e a outra pessoa precisa vir na consulta.”
“N de Necessidade, a mesma que apareceu no SPIN.”
“T de Timing: a urgência. Para quando ele quer resolver?”

“Você entra na consulta sabendo quem é o paciente, o que dói, quanto ele está disposto a investir e quem decide junto. Isso muda completamente a consulta.”`,

  'no-show': `[NÃO DEIXAR ESCAPAR · 1 min 30] “Vamos para o paciente que marca e não aparece. Mesmo exemplo: R$ 5.000 em anúncio, 50 consultas marcadas. Cada consulta marcada custou R$ 100.”

(clique) “Se 10 não apareceram, foram R$ 1.000 jogados fora, além da cadeira vazia na sua agenda.”

(clique) “Como evitar? Lembrete um dia antes e no dia, mesmo que a consulta seja de graça, para o paciente se comprometer. Sinal: se o seu no-show é alto, ou se você já é high ticket, vale cobrar. Quem quer passar com você não se opõe ao sinal, assim como não se opõe ao valor da consulta.”

“E no-show tem dono: é responsabilidade de quem conduz o processo comercial fazer o paciente comparecer. Por isso, no número que vocês acompanham, eu quero ver consulta realizada, não consulta marcada.”`,

  'confirmacao': `[NÃO DEIXAR ESCAPAR · 30 s] Presente para foto. Nomes e horários são de exemplo.

“Três mensagens simples. Ao agendar, reforce que o horário foi reservado para o paciente: isso gera compromisso. Um dia antes, peça a confirmação. No dia, mande o endereço.”

“Essas três dá para automatizar no CRM assim que a consulta é marcada.”`,

  'modelo': `[2 min] O diagrama do processo comercial inteiro, depois de mostrar os papéis no slide anterior.

“Vocês são o maior agente de vendas da clínica: o paciente compra de vocês, não da secretária. Vocês não precisam trazer o paciente, nem responder o WhatsApp, nem passar o cartão. Mas o convencimento passa por vocês.”

“Juntando tudo, este é o processo comercial de uma clínica, de ponta a ponta. Primeiro, a demanda: conteúdo, tráfego pago e indicação. É o tema do Dani, à tarde. Segundo, a pré-venda: a secretária ou um SDR responde em 5 minutos, qualifica com a ficha, agenda, confirma e faz o follow-up. Terceiro, a venda: o médico é o closer, faz a anamnese, usa a autoridade e indica o protocolo. Se a clínica tiver uma gerente comercial, é ela quem apresenta o investimento. Quarto, o pós-venda: retorno, manutenção do protocolo e indicação.”

“E dois laços. O pontilhado é a reativação: quem foi perdido volta para a pré-venda, com a cadência do motivo dele.”

“O laranja é a indicação. A maioria de vocês vive de indicação, mas trata isso como sorte. Indicação é processo comercial: o momento de pedir é logo depois que o paciente fechou, quando ele está mais confiante na decisão. E a indicação volta como demanda, e é a demanda mais qualificada que existe, porque já chega confiando em você.”

Exemplo de como pedir no fechamento: “Ana, que bom que você decidiu começar. Quem você conhece que passa pela mesma situação e merecia esse cuidado? Posso deixar um horário reservado para essa pessoa.”`,

  'vou-pensar-maos': `[CONVERSÃO · 1 min] Segunda dinâmica, para reacender a energia no meio da palestra.

“Levanta a mão quem ouviu ‘vou pensar’ de um paciente esta semana.” (quase todos)

(clique) “Agora mantém levantada só quem sabe exatamente o que esse paciente foi pensar.” (quase ninguém)

“Esse é o problema. ‘Vou pensar’ não é um motivo. É uma porta fechada que ninguém tentou abrir.”`,

  'vou-pensar': `[2 min] “Quando o paciente diz ‘vou pensar’, existe algo que fez ele pensar. Em geral é uma destas quatro coisas: se é o momento, se cabe no bolso, se é exatamente o que ele buscava, ou se ele está preparado para o pós, para a recuperação.”

“O seu trabalho, ou de quem está fechando, é descobrir qual delas é. E a pergunta é simples, sem pressão: ‘Claro. Para eu te ajudar a pensar: o que exatamente você quer pensar?’”

“E quem cobra acima do mercado vai ouvir isto toda semana: ‘achei que o investimento era menor’. Primeiro, entenda a referência: menor quanto, onde viu, com quem. Segundo, compare o que está incluído, não o preço. Terceiro, volte para a dor que ele contou na anamnese: é aqui que a pergunta de Implicação vira argumento. E quarto: quem fecha precisa de uma política comercial clara, até onde pode ir em desconto e parcelamento. Acima disso, consulta você.”

“O ideal é que o paciente decida no dia. Se não decidir, ele sai com o próximo passo marcado e o motivo registrado.”`,

  'provocacao': `[1 min 30] Interação. Fazer a pergunta e esperar respostas de verdade.

“Levanta a mão quem recebeu mais de dez mensagens hoje, só até agora. De família, de sócio, de grupo…” (quase todos)

(clique) “E quantas ligações vocês receberam hoje?” (poucos ou nenhum)

(clique) “As pessoas acham que ligar é coisa do passado. Eu, como vendedor, enxergo o contrário: no WhatsApp, a mensagem da clínica de vocês está disputando espaço com dezenas de outras. No telefone, a concorrência é muito menor.”

“O problema é que, quando o paciente fala ‘alô’, ninguém da clínica sabe o que falar. Então ninguém liga. Daqui a pouco eu resolvo isso para vocês.”`,

  'touchpoint': `[1 min 30] “O que a maioria faz? Manda três mensagens, não tem resposta, descarta o lead e conclui que o lead era ruim porque não respondeu. Antes de descartar alguém, a clínica precisa de pelo menos 7 ou 8 touchpoints. E outro erro: achar que touchpoint é mensagem. Oito mensagens no WhatsApp não são oito touchpoints: é o mesmo canal, a mesma pilha de notificações.”

“Touchpoint é ponto de contato diferente: mensagem, ligação, áudio, e-mail, em dias diferentes.”

Nuance importante (antecipe a objeção): “Alguém vai dizer: ‘mas ninguém atende número desconhecido’. É verdade: numa pesquisa de 2024, mais da metade dos brasileiros disse que não atende. Por isso a ligação vem combinada: a mensagem avisa que a clínica vai ligar, e a ligação sai do número da clínica ou pelo próprio WhatsApp, onde o paciente vê o nome e a foto.”`,

  'cadencia': `[1 min 30] Deixar o slide parado alguns segundos para as fotos.

“Mais um presente. Uma cadência de dez dias, com dez pontos de contato. Cadência é juntar três coisas: o dia, o canal e o que dizer. Cada ícone é um contato: a mensagem no WhatsApp, a ligação e o e-mail. A ordem importa: no dia 1, a mensagem avisa que a clínica vai ligar; no dia 6, a ligação vem primeiro e a mensagem vem depois, para quem não atendeu.”

Sugestão do que dizer em cada contato:
• Dia 1: mensagem avisando a ligação (“Oi, Ana! Vi sua mensagem sobre o acompanhamento. Te ligo em 5 minutos, pode ser?”) e a ligação.
• Dia 2: mensagem com algo de valor (como funciona o acompanhamento, um conteúdo do médico).
• Dia 3: nova tentativa de ligação, em outro horário.
• Dia 5: e-mail com mais detalhes e mensagem avisando que mandou.
• Dia 6: ligação e, se não atender, mensagem com duas opções de horário.
• Dia 10: última ligação e a mensagem de despedida.

“Depois do dia 10, o paciente não vai para o lixo. Vai para a base, com o motivo registrado no CRM, para ser reativado depois.”`,

  'roteiro': `[1 min 30] Presente para foto. Deixar parado para foto.

“Lembram que eu disse que ninguém liga porque ninguém sabe o que falar depois do ‘alô’? Aqui está um roteiro simples, em seis passos.”

Ler rápido os passos, destacando dois:
• Passo 3: é a mesma anamnese do começo da palestra, agora por telefone.
• Passo 5: sempre duas opções de horário, nunca “quando fica bom para você?”.

“E o passo 6 é o que quase ninguém faz: se não fechou, a ligação termina com o próximo contato combinado e registrado.”

Nomes e frases são de exemplo; cada clínica adapta para a sua especialidade.`,

  'motivos-perda': `[2 min] Presente para foto.

“Quando um paciente é dado como perdido, a jornada não acaba. Mas, para fazer alguma coisa com ele, você precisa saber o motivo.”

“Desqualificado é um motivo de perda, mas nem todo perdido é desqualificado. Sem contato é quem parou de responder mesmo depois dos dez touchpoints: volta numa nova cadência, com um motivo novo. Quem disse que não era prioridade: você volta na data que ele mesmo te deu. Quem não tinha o investimento: volta com uma condição ou uma novidade.”

“Quem fechou com outro médico: só relacionamento, sem insistência. E quem está fora do perfil, porque buscava outra especialidade, é encaminhado, e não reativado.”

“Cada motivo tem a sua cadência e a sua periodicidade. É isso que transforma aqueles R$ 45 mil parados em venda.”`,

  'curso-igual': `[1 min 30] Provocação: o médico é o dono do processo.

“Quantos aqui já mandaram a secretária para um curso de vendas e ela voltou igual?”

“Ela não voltou igual porque o curso era ruim. Voltou igual porque voltou sem um processo comercial criado, sem um plano das ações que tem que fazer, e sem ninguém acompanhando e revisando. E isso, gente, é responsabilidade de vocês.”

“Quatro coisas mudam isso. Processo escrito: as etapas, os critérios de qualificação e os roteiros. Rotina diária: o CRM mostra as tarefas do dia. Role play: treinar as objeções antes de ouvir do paciente. E cliente oculto: alguém de fora manda mensagem e liga para a sua clínica, para você ver o que o paciente realmente vive. E medir o que mudou: no processo, na execução e no resultado. Feeling não é regra de análise.”

“Não tem tempo? Tudo bem: você pode contar com parceiros. Uma agência, um serviço de implementação comercial e acompanhamento, uma consultoria ou uma mentoria podem desenhar o processo, garantir que ele está sendo seguido e te trazer os números. Mas a gestão, e a decisão, continuam sendo suas.”`,

  'numeros': `[GESTÃO · 1 min 30] Provocação em duas frentes.

“Na esquerda, o que quase todo médico olha: faturamento, agenda cheia, consultas marcadas e a pergunta ‘o marketing trouxe lead?’. São números de resultado. Eles dizem que algo está errado, mas não dizem onde.”

“Na direita, o que vocês deveriam olhar. Quantos leads caíram, de que canal, e quantos realmente tiveram uma conversa. Quantas consultas foram realizadas, não marcadas: a diferença é o no-show. Quantos fecharam por consulta realizada. Quantos estão parados em ‘vou pensar’ ou sem resposta. Quantos foram perdidos, e por qual motivo. E, de bônus, o ticket médio e quanto vocês pagam por venda, o CAC.”

“Como saber se o problema é marketing ou vendas? Se você converte menos de 10% dos leads, talvez esteja chegando lead pouco qualificado. Se de 50 contatos você converte 40, a sua conversão é ótima: falta aquisição. É o equilíbrio entre as duas pontas.”`,

  'multiplica': `[GESTÃO · 1 min] Explicar devagar: é o argumento de que não precisa dobrar o marketing.

“Por que olhar cada etapa separada? Porque elas se multiplicam. Se você melhora 10% a taxa de leads que viram conversa, 10% a de conversas que viram consulta marcada, 10% a de marcadas que viram realizadas (é o no-show), e 10% a de realizadas que fecham…”

(clique) “…1,1 vezes 1,1 vezes 1,1 vezes 1,1 dá 1,46. São 46% a mais de vendas, com a mesma verba de marketing. Nenhuma dessas melhorias é heroica. Juntas, mudam o ano da clínica.”

Conta de exemplo: 100 leads, 60 conversas, 30 marcadas, 24 realizadas, 10 fechadas. Com +10% em cada etapa: 100 → 66 → 36,3 → 31,9 → 14,6 fechamentos (+46%).`,

  'automacao': `[GESTÃO · 1 min 30] “Eu sou adepto da venda humanizada, feita por uma pessoa orientada a vendas. Mas muita coisa pode e deve ser automatizada.”

“A primeira mensagem. O lembrete e a confirmação assim que o paciente marca a consulta. O avanço do paciente no CRM conforme a conversa. O preenchimento dos dados do CRM a partir do que foi falado no WhatsApp. E um resumo do funil que chega no seu WhatsApp ou aparece num painel, para você não virar babá do time.”

“Com bons roteiros e um processo bem desenhado, talvez você nem precise de chatbot. A secretária fica semiautomatizada, e o atendimento continua humano. A conversa, a ligação e o fechamento continuam sendo de gente.”

“Mas atenção: dado sem ação é só dado. E todo esse painel só é confiável se o CRM for atualizado. Quem atualiza é a secretária. Auditar se o processo está sendo executado é responsabilidade sua.”

Não citar ferramentas pelo nome.`,

  'networking': `[FECHAMENTO · 1 min] Provocação que abre espaço para o encerramento do Gustavo, sem fazer o pitch.

“Uma última pergunta: onde vocês vão buscar isso depois de hoje? Vocês podem ir sozinhos: livro, curso, tentativa e erro. E vão descobrir na prática, com o próprio dinheiro, o que não funciona.”

“Ou podem buscar com quem já chegou lá. Fazer benchmark. Trocar figurinha com médicos que já têm uma máquina de aquisição e conversão funcionando. Ver por dentro como funciona o comercial de uma clínica que vende caro. Aprender com quem já faz, como o próprio Gustavo.”

“O que vocês ouviram aqui em 40 minutos, tem médico aplicando todo dia. E a troca com eles vale mais do que qualquer slide.”`,

  'encerramento': `[FECHAMENTO · 1 min] Fala final, devagar:

“Se vocês levarem só três coisas daqui: qualifiquem antes de falar do protocolo, porque a anamnese vem antes da conduta. Descubram o que é o ‘vou pensar’ e tratem na hora. E nenhum paciente perdido sem motivo: cada motivo tem a sua cadência.”

“A venda começa no ‘oi’ e termina no pagamento. O que acontece no meio é responsabilidade de vocês. À tarde, o Dani, meu sócio, mostra como fazer chegar mais ‘ois’ certos. Obrigado!”

Este slide também funciona para foto.`,
}
