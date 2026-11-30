export type DetetiveProfile = 'aluno' | 'professor' | 'nao_docente';

export type DetetiveMode = 'exploracao' | 'desafio' | 'avaliacao';

export type SessionTransport = 'none' | 'live_voice' | 'text_fallback';

export type TutorActivityState =
  | 'idle'
  | 'connecting'
  | 'listening'
  | 'processing'
  | 'responding'
  | 'unavailable'
  | 'ended';

export interface TranscriptEntry {
  id: string;
  role: 'user' | 'tutor' | 'system';
  text: string;
  timestamp: string;
  via: 'voice' | 'text' | 'screen' | 'notice';
}

export interface LearningReport {
  perfil: DetetiveProfile;
  modo: DetetiveMode;
  situacaoAnalisada: string;
  riscosEAmeacas: string[];
  conhecimentosAutonomos: string[];
  conhecimentosComApoio: string[];
  boasPraticasIdentificadas: string[];
  aspetosARever: string[];
  recomendacoesMelhoria: string[];
  sintesePedagogica: string;
}

export interface ProfileOption {
  id: DetetiveProfile;
  label: string;
  description: string;
  audienceHint: string;
  starterPrompts: Record<DetetiveMode, string[]>;
}

export interface ModeOption {
  id: DetetiveMode;
  label: string;
  shortLabel: string;
  description: string;
  pedagogicalGoal: string;
}
