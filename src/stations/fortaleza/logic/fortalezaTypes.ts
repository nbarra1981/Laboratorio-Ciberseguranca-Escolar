export type FortalezaView = 'home' | 'passwords' | 'mfa' | 'domino' | 'challenge';

export type PasswordStrengthLevel = 'muito_fraca' | 'fraca' | 'razoavel' | 'robusta';

export interface PasswordAnalysisResult {
  level: PasswordStrengthLevel;
  label: string;
  /** Escala pedagógica interna (0–100) apenas para a barra visual */
  meterPercent: number;
  length: number;
  hasUpper: boolean;
  hasLower: boolean;
  hasDigit: boolean;
  hasSymbol: boolean;
  issues: string[];
  suggestions: string[];
  stepByStep: string[];
}

export interface PasswordGenOptions {
  length: number;
  includeUpper: boolean;
  includeLower: boolean;
  includeDigits: boolean;
  includeSymbols: boolean;
}

export interface PassphraseGenOptions {
  wordCount: number;
  separator: '-' | '_' | ' ';
  capitalize: boolean;
  appendDigit: boolean;
}

export interface FictionalPasswordExample {
  id: string;
  label: string;
  value: string;
  note: string;
}

export type MfaScenarioId =
  | 'password_only'
  | 'password_plus_mfa'
  | 'unexpected_prompt'
  | 'phishing_code';

export interface MfaFactorInfo {
  id: 'know' | 'have' | 'are';
  title: string;
  examples: string;
  description: string;
}

export interface MfaMechanismInfo {
  id: string;
  name: string;
  phishingProtection: 'Baixa' | 'Moderada' | 'Elevada';
  advantages: string;
  limitations: string;
}

export type DominoServiceId = 'email' | 'moodle' | 'm365' | 'social' | 'cloud';

export type DominoScenario = 'reused' | 'unique';

export interface DominoService {
  id: DominoServiceId;
  name: string;
  schoolRole: string;
}

export type ChallengeDifficulty = 'iniciado' | 'intermedio' | 'avancado';

export type ChallengeFormat = 'escolha_multipla' | 'verdadeiro_falso' | 'decisao';

export interface ChallengeQuestion {
  id: string;
  difficulty: ChallengeDifficulty;
  format: ChallengeFormat;
  topic: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  bestPractice: string;
}

export interface ChallengeSummary {
  difficulty: ChallengeDifficulty;
  totalAnswered: number;
  totalCorrect: number;
  demonstratedTopics: string[];
  topicsToReview: string[];
  recommendations: string[];
}

export type WorksheetDifficulty = ChallengeDifficulty | 'misto';

export const WORKSHEET_QUESTION_COUNT_OPTIONS = [5, 10, 15, 20, 30, 60] as const;

export type WorksheetQuestionCountOption = (typeof WORKSHEET_QUESTION_COUNT_OPTIONS)[number];

export interface WorksheetConfig {
  difficulty: WorksheetDifficulty;
  questionCount: WorksheetQuestionCountOption;
  includeSolutions: boolean;
}

export interface WorksheetQuestionItem {
  number: number;
  question: ChallengeQuestion;
}

export interface GeneratedWorksheet {
  id: string;
  difficulty: WorksheetDifficulty;
  difficultyLabel: string;
  questionCount: number;
  includeSolutions: boolean;
  items: WorksheetQuestionItem[];
}

