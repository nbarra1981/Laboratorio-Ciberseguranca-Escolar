import { getCryptoRandomInt, shuffleWithCrypto } from './fortalezaLogic';
import {
  WORKSHEET_QUESTION_COUNT_OPTIONS,
  type ChallengeFormat,
  type ChallengeQuestion,
  type GeneratedWorksheet,
  type WorksheetConfig,
  type WorksheetDifficulty,
  type WorksheetQuestionCountOption,
} from './fortalezaTypes';

export function getWorksheetDifficultyLabel(difficulty: WorksheetDifficulty): string {
  switch (difficulty) {
    case 'iniciado':
      return 'Iniciado';
    case 'intermedio':
      return 'Intermédio';
    case 'avancado':
      return 'Avançado';
    case 'misto':
      return 'Misto';
  }
}

export function getWorksheetFormatLabel(format: ChallengeFormat): string {
  switch (format) {
    case 'escolha_multipla':
      return 'Escolha múltipla';
    case 'verdadeiro_falso':
      return 'Verdadeiro ou falso';
    case 'decisao':
      return 'Decisão prática';
  }
}

export function getOptionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

export function getAvailableQuestionsForWorksheetDifficulty(
  bank: readonly ChallengeQuestion[],
  difficulty: WorksheetDifficulty,
): ChallengeQuestion[] {
  if (difficulty === 'misto') {
    return [...bank];
  }
  return bank.filter((question) => question.difficulty === difficulty);
}

export function getMaxAvailableCount(
  bank: readonly ChallengeQuestion[],
  difficulty: WorksheetDifficulty,
): number {
  return getAvailableQuestionsForWorksheetDifficulty(bank, difficulty).length;
}

export function getSelectableQuestionCounts(
  bank: readonly ChallengeQuestion[],
  difficulty: WorksheetDifficulty,
): Array<{ count: WorksheetQuestionCountOption; available: boolean }> {
  const maxAvailable = getMaxAvailableCount(bank, difficulty);
  return WORKSHEET_QUESTION_COUNT_OPTIONS.map((count) => ({
    count,
    available: count <= maxAvailable,
  }));
}

export function clampQuestionCountToBank(
  requestedCount: WorksheetQuestionCountOption,
  bank: readonly ChallengeQuestion[],
  difficulty: WorksheetDifficulty,
): WorksheetQuestionCountOption {
  const maxAvailable = getMaxAvailableCount(bank, difficulty);
  if (requestedCount <= maxAvailable) {
    return requestedCount;
  }
  const selectable = WORKSHEET_QUESTION_COUNT_OPTIONS.filter((count) => count <= maxAvailable);
  if (selectable.length > 0) {
    return selectable[selectable.length - 1];
  }
  return WORKSHEET_QUESTION_COUNT_OPTIONS[0];
}

export function generateExerciseWorksheet(
  bank: readonly ChallengeQuestion[],
  config: WorksheetConfig,
): GeneratedWorksheet {
  const pool = getAvailableQuestionsForWorksheetDifficulty(bank, config.difficulty);
  if (pool.length === 0) {
    throw new Error('Não existem questões disponíveis para o nível de dificuldade selecionado.');
  }

  const safeCount = clampQuestionCountToBank(config.questionCount, bank, config.difficulty);
  const actualCount = Math.min(safeCount, pool.length);
  const selected = shuffleWithCrypto(pool).slice(0, actualCount);

  const randomSuffix = getCryptoRandomInt(0x100000).toString(16).padStart(5, '0');

  return {
    id: `ficha-${config.difficulty}-${actualCount}-${Date.now().toString(36)}-${randomSuffix}`,
    difficulty: config.difficulty,
    difficultyLabel: getWorksheetDifficultyLabel(config.difficulty),
    questionCount: selected.length,
    includeSolutions: config.includeSolutions,
    items: selected.map((question, index) => ({
      number: index + 1,
      question,
    })),
  };
}

export function buildWorksheetFilename(worksheet: GeneratedWorksheet): string {
  return `ficha-exercicios-fortaleza-digital-${worksheet.difficulty}-${worksheet.questionCount}q.docx`;
}

export function buildWorksheetPdfFilename(worksheet: GeneratedWorksheet): string {
  return `ficha-exercicios-fortaleza-digital-${worksheet.difficulty}-${worksheet.questionCount}q.pdf`;
}
