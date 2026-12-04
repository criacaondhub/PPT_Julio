import type { SlideDef } from '@/components/ui/Deck'
import { S01Cover } from './S01Cover'
import { S02Maos } from './S02Maos'
import { S03QuemSou } from './S03QuemSou'
import { S04Definicao } from './S04Definicao'
import { S05DadoWhatsapp } from './S05DadoWhatsapp'
import { S06DadoJornada } from './S06DadoJornada'
import { S07DadoVelocidade } from './S07DadoVelocidade'
import { S08Crm } from './S08Crm'
import { S09Processo } from './S09Processo'
import { S10Conta1 } from './S10Conta1'
import { S11Conta2 } from './S11Conta2'
import { S12Conta3 } from './S12Conta3'
import { S13DuasEtapas } from './S13DuasEtapas'
import { S14TirarPedido } from './S14TirarPedido'
import { S15Criterios } from './S15Criterios'
import { S16Anamnese } from './S16Anamnese'
import { S17Ficha } from './S17Ficha'
import { S18NoShow } from './S18NoShow'
import { S19Confirmacao } from './S19Confirmacao'
import { S20Modelo } from './S20Modelo'
import { S21VouPensarMaos } from './S21VouPensarMaos'
import { S22VouPensar } from './S22VouPensar'
import { S23Provocacao } from './S23Provocacao'
import { S24Touchpoint } from './S24Touchpoint'
import { S25Cadencia } from './S25Cadencia'
import { S26Roteiro } from './S26Roteiro'
import { S27MotivosPerda } from './S27MotivosPerda'
import { S28CursoIgual } from './S28CursoIgual'
import { S29Numeros } from './S29Numeros'
import { S30Multiplica } from './S30Multiplica'
import { S31Automacao } from './S31Automacao'
import { S32Networking } from './S32Networking'
import { S33Encerramento } from './S33Encerramento'

/** Ordem da apresentação. `steps` = cliques de revelação antes de avançar (iguais ao original). */
export const SLIDES: SlideDef[] = [
  { id: 'cover', surface: 'dark', steps: 0, Component: S01Cover },
  { id: 'maos', surface: 'dark', steps: 5, Component: S02Maos },
  { id: 'quem-sou', surface: 'dark', steps: 0, Component: S03QuemSou },
  { id: 'definicao', surface: 'light', steps: 0, Component: S04Definicao },
  { id: 'dado-whatsapp', surface: 'light', steps: 0, Component: S05DadoWhatsapp },
  { id: 'dado-jornada', surface: 'light', steps: 0, Component: S06DadoJornada },
  { id: 'dado-velocidade', surface: 'dark', steps: 0, Component: S07DadoVelocidade },
  { id: 'crm', surface: 'light', steps: 0, Component: S08Crm },
  { id: 'processo', surface: 'light', steps: 3, Component: S09Processo },
  { id: 'conta-1', surface: 'light', steps: 9, Component: S10Conta1 },
  { id: 'conta-2', surface: 'accent', steps: 0, Component: S11Conta2 },
  { id: 'conta-3', surface: 'light', steps: 0, Component: S12Conta3 },
  { id: 'duas-etapas', surface: 'light', steps: 0, Component: S13DuasEtapas },
  { id: 'tirar-pedido', surface: 'light', steps: 0, Component: S14TirarPedido },
  { id: 'criterios', surface: 'light', steps: 0, Component: S15Criterios },
  { id: 'anamnese', surface: 'light', steps: 0, Component: S16Anamnese },
  { id: 'ficha', surface: 'dark', steps: 0, Component: S17Ficha },
  { id: 'no-show', surface: 'light', steps: 2, Component: S18NoShow },
  { id: 'confirmacao', surface: 'light', steps: 0, Component: S19Confirmacao },
  { id: 'modelo', surface: 'light', steps: 0, Component: S20Modelo },
  { id: 'vou-pensar-maos', surface: 'dark', steps: 1, Component: S21VouPensarMaos },
  { id: 'vou-pensar', surface: 'light', steps: 0, Component: S22VouPensar },
  { id: 'provocacao', surface: 'dark', steps: 2, Component: S23Provocacao },
  { id: 'touchpoint', surface: 'light', steps: 0, Component: S24Touchpoint },
  { id: 'cadencia', surface: 'dark', steps: 0, Component: S25Cadencia },
  { id: 'roteiro', surface: 'dark', steps: 0, Component: S26Roteiro },
  { id: 'motivos-perda', surface: 'light', steps: 0, Component: S27MotivosPerda },
  { id: 'curso-igual', surface: 'light', steps: 0, Component: S28CursoIgual },
  { id: 'numeros', surface: 'light', steps: 0, Component: S29Numeros },
  { id: 'multiplica', surface: 'light', steps: 1, Component: S30Multiplica },
  { id: 'automacao', surface: 'light', steps: 0, Component: S31Automacao },
  { id: 'networking', surface: 'dark', steps: 0, Component: S32Networking },
  { id: 'encerramento', surface: 'dark', steps: 0, Component: S33Encerramento },
]
