import type { StationDefinition } from './types';
import { FlashCardsStation } from '../stations/flashcards/FlashCardsStation';
import { SecretariaStation } from '../stations/secretaria/SecretariaStation';
import { DetetiveStation } from '../stations/detetive/DetetiveStation';
import { FortalezaStation } from '../stations/fortaleza/FortalezaStation';

/**
 * Registo central de estações do Laboratório de Informática.
 * Para integrar uma nova estação de aprendizagem, basta criar o respetivo módulo
 * em `src/stations/` e registá-lo neste vetor.
 */
export const stationsRegistry: StationDefinition[] = [
  {
    id: 'estacao-1-flashcards',
    number: 1,
    title: 'FlashCards: Cibersegurança nas Escolas',
    shortTitle: 'FlashCards de Cibersegurança',
    subtitle: 'Estação 1 — FlashCards: Cibersegurança nas Escolas',
    description:
      'Estuda, revê e consolida 30 cenários práticos de cibersegurança escolar através de recordação ativa e repetição orientada em cinco domínios essenciais.',
    methodology: 'Recordação ativa e repetição orientada',
    estimatedTime: '10 a 20 min',
    status: 'active',
    topics: [
      'Autenticação e Acessos',
      'Engenharia Social',
      'Privacidade e Dados',
      'Equipamentos e Redes',
      'Informação e Incidentes',
    ],
    component: FlashCardsStation,
  },
  {
    id: 'estacao-2-secretaria',
    number: 2,
    title: 'A Secretária do Professor',
    shortTitle: 'Secretária Segura',
    subtitle: 'Estação 2 — A Secretária do Professor',
    description:
      'Quadro interativo sobre a secretária de um professor para identificar 8 riscos de ciber-higiene, pautas em papel, post-its, router e boas práticas com voz em português.',
    methodology: 'Quadro interativo com imagem e quiz',
    estimatedTime: '15 a 25 min',
    status: 'active',
    topics: [
      'Ciber-higiene',
      'Controlo de acessos',
      'Gestão de credenciais e MFA',
      'RGPD e proteção documental',
      'Segurança de redes e USB',
    ],
    component: SecretariaStation,
  },
  {
    id: 'estacao-3-detetive',
    number: 3,
    title: 'O Detetive Digital — Investiga, Questiona e Protege',
    shortTitle: 'O Detetive Digital',
    subtitle: 'Estação 3 — O Detetive Digital',
    description:
      'Tutoria socrática interativa por voz, texto e partilha de ecrã para alunos, professores e pessoal não docente investigarem riscos e protegerem-se autonomamente.',
    methodology: 'Tutoria socrática adaptativa',
    estimatedTime: '10 a 20 min',
    status: 'active',
    topics: [
      'Ciber-higiene escolar',
      'Engenharia social',
      'Proteção de dados',
      'Pensamento crítico',
    ],
    component: DetetiveStation,
  },
  {
    id: 'estacao-4-fortaleza',
    number: 4,
    title: 'A Fortaleza Digital',
    shortTitle: 'A Fortaleza Digital',
    subtitle: 'Estação 4 — A Fortaleza Digital',
    description:
      'Laboratório de palavras-passe fictícias, simulador de autenticação multifator, efeito dominó da reutilização de credenciais e desafio interativo por níveis.',
    methodology: 'Simulação interativa e desafio prático',
    estimatedTime: '15 a 25 min',
    status: 'active',
    topics: [
      'Palavras-passe seguras',
      'Autenticação multifator',
      'Gestores de credenciais',
      'Proteção de contas',
    ],
    component: FortalezaStation,
  },
  {
    id: 'estacao-4-privacidade',
    number: 5,
    title: 'Auditoria de Privacidade Escolar',
    shortTitle: 'Auditoria de Privacidade',
    subtitle: 'Estação 5 — Proteção de Dados e Imagem',
    description:
      'Desafios de decisão sobre partilha de fotografias, permissões de aplicações móveis e proteção de documentos da turma.',
    methodology: 'Cenários de decisão',
    estimatedTime: 'Em preparação',
    status: 'coming_soon',
    topics: ['Direito à imagem', 'Permissões móveis', 'Minimização de dados'],
  },
];

export function getStationById(id: string | null): StationDefinition | undefined {
  if (!id) {
    return undefined;
  }
  return stationsRegistry.find((station) => station.id === id);
}
