import type {
  ChallengeDifficulty,
  ChallengeQuestion,
  ChallengeSummary,
  FictionalPasswordExample,
  PassphraseGenOptions,
  PasswordAnalysisResult,
  PasswordGenOptions,
  PasswordStrengthLevel,
} from './fortalezaTypes';

export const FORTALEZA_TITLE = 'A Fortaleza Digital';
export const FORTALEZA_SUBTITLE = 'Protege as tuas contas. Protege a tua identidade.';
export const FORTALEZA_INTRO =
  'Todos os dias utilizamos contas digitais para comunicar, estudar, trabalhar e aceder a diferentes serviços. Nesta estação vais aprender a proteger as tuas contas e a tua identidade digital através de experiências, simulações e desafios interativos.';

export const FICTIONAL_PASSWORD_WARNING =
  'Nunca introduzas uma palavra-passe que utilizas ou que já utilizaste numa conta real. Utiliza exclusivamente palavras-passe fictícias.';

export const DOMINO_CLOSING_MESSAGE =
  'Uma palavra-passe diferente para cada conta ajuda a evitar que um único incidente comprometa toda a tua identidade digital.';

export const FICTIONAL_PASSWORD_EXAMPLES: FictionalPasswordExample[] = [
  {
    id: 'seq',
    label: '123456',
    value: '123456',
    note: 'Sequência numérica extremamente comum e fácil de adivinhar.',
  },
  {
    id: 'pattern',
    label: 'Escola2025!',
    value: 'Escola2025!',
    note: 'Tem maiúscula, algarismos e símbolo, mas usa uma palavra previsível e um ano.',
  },
  {
    id: 'keyboard',
    label: 'qwerty123',
    value: 'qwerty123',
    note: 'Padrão de teclado seguido de sequência numérica simples.',
  },
  {
    id: 'medium-phrase',
    label: 'janela-azul-19',
    value: 'janela-azul-19',
    note: 'Começa a ganhar comprimento, mas ainda é relativamente curta e previsível.',
  },
  {
    id: 'strong-phrase',
    label: 'farol-caderno-pinheiro-bussola',
    value: 'farol-caderno-pinheiro-bussola',
    note: 'Frase-passe longa e composta por palavras independentes e difíceis de prever.',
  },
];

/**
 * Lista local de palavras em português europeu (sem espaços nem acentos ambíguos)
 * selecionadas aleatoriamente de forma segura.
 */
export const PORTUGUESE_PASSPHRASE_WORDS: readonly string[] = [
  'abril', 'acorde', 'agulha', 'aldeia', 'alvor', 'amendoa', 'ancora', 'anel',
  'apito', 'arvore', 'asfalto', 'atlas', 'aurora', 'aveia', 'azulejo', 'bacia',
  'balao', 'banco', 'barco', 'farol', 'biblioteca', 'bilhete', 'borda', 'bosque',
  'brisa', 'bussola', 'cabana', 'cadeado', 'caderno', 'caixa', 'calhau', 'caminho',
  'campainha', 'caneta', 'canto', 'caravela', 'carta', 'cascata', 'castelo', 'cedro',
  'cesto', 'chave', 'chuva', 'cidade', 'cimeira', 'claro', 'colina', 'compota',
  'concha', 'corda', 'coroa', 'corredor', 'costa', 'cristal', 'cruz', 'cumeeira',
  'dado', 'degrau', 'deserto', 'diario', 'dobra', 'duna', 'eco', 'edificio',
  'enseada', 'envelope', 'escada', 'escola', 'escudo', 'esfera', 'espelho', 'espiga',
  'esquina', 'estacao', 'estante', 'estrela', 'estuario', 'fagulha', 'fala', 'fardo',
  'fecho', 'ferro', 'festa', 'fibra', 'ficha', 'figo', 'fita', 'flauta',
  'folha', 'fonte', 'forja', 'fortaleza', 'frente', 'fruto', 'fumo', 'galho',
  'gaveta', 'gelo', 'gesto', 'globo', 'gota', 'grade', 'granja', 'gruta',
  'guarda', 'harpa', 'haste', 'horta', 'ilha', 'indice', 'inverno', 'janela',
  'jardim', 'jarra', 'jasmim', 'jorna', 'lagoa', 'laje', 'lanterna', 'lapis',
  'leitura', 'leme', 'lenda', 'leque', 'livro', 'lomba', 'lousa', 'luva',
  'madeira', 'malha', 'mapa', 'marfim', 'margem', 'mastro', 'medalha', 'melodia',
  'mesa', 'mirante', 'moinho', 'moldura', 'montanha', 'muralha', 'navio', 'neblina',
  'neve', 'ninho', 'noite', 'norte', 'nuvem', 'oceano', 'olival', 'onda',
  'orvalho', 'padrao', 'pagina', 'painel', 'palco', 'palma', 'pano', 'papel',
  'parque', 'passo', 'pedra', 'pente', 'perfil', 'perola', 'piano', 'pilar',
  'pinheiro', 'pista', 'planalto', 'pluma', 'poema', 'pomar', 'ponte', 'porta',
  'porto', 'prado', 'prata', 'prato', 'praia', 'prisma', 'quadro', 'quarto',
  'queda', 'quinta', 'ramo', 'rascunho', 'recife', 'rede', 'regato', 'regra',
  'relogio', 'remo', 'riacho', 'ribeira', 'rocha', 'roda', 'rosa', 'rosto',
  'rotina', 'ritmo', 'sabor', 'sala', 'salto', 'seara', 'seixo', 'selva',
  'senda', 'serra', 'sinal', 'sino', 'sol', 'sombra', 'sonho', 'sopros',
  'sorte', 'sulco', 'tabua', 'tampa', 'tapete', 'tecla', 'teia', 'telha',
  'tempo', 'tenda', 'terra', 'tesoura', 'tinta', 'tijolo', 'tom', 'torre',
  'traco', 'trilho', 'tronco', 'tunel', 'turma', 'ulmeiro', 'vaga', 'vale',
  'vapor', 'varanda', 'vaso', 'vela', 'vento', 'verao', 'verde', 'verso',
  'vidro', 'viga', 'vinha', 'viola', 'visao', 'volta', 'voz', 'zelo',
];

const COMMON_WEAK_TOKENS = [
  '123456',
  '12345678',
  '123456789',
  'password',
  'pass',
  'palavra',
  'palavrapasse',
  'segredo',
  'admin',
  'administrador',
  'qwerty',
  'azerty',
  'asdf',
  'zxcv',
  'escola',
  'aluno',
  'alunos',
  'professor',
  'docente',
  'turma',
  'portugal',
  'lisboa',
  'porto',
  'coimbra',
  'benfica',
  'sporting',
  'teste',
  'utilizador',
  'moodle',
  'fortaleza',
  'welcome',
  'iloveyou',
  'letmein',
];

const KEYBOARD_SEQUENCES = [
  'qwertyuiop',
  'asdfghjkl',
  'zxcvbnm',
  '1234567890',
  '0987654321',
  'abcdefghijklmnopqrstuvwxyz',
  'zyxwvutsrqponmlkjihgfedcba',
];

/**
 * Gera um número inteiro aleatório uniforme no intervalo [0, maxExclusive[
 * utilizando amostragem aleatória segura com rejeição.
 */
export function getCryptoRandomInt(maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new Error('maxExclusive deve ser um inteiro positivo.');
  }
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
    throw new Error('Mecanismo de aleatoriedade indisponível neste ambiente.');
  }
  const maxUint32 = 0x100000000;
  const limit = maxUint32 - (maxUint32 % maxExclusive);
  const buffer = new Uint32Array(1);
  let value = 0;
  do {
    cryptoObj.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);
  return value % maxExclusive;
}

export function shuffleWithCrypto<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = getCryptoRandomInt(i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function hasSequentialChars(text: string, minRun = 4): boolean {
  const lower = text.toLowerCase();
  if (lower.length < minRun) return false;

  for (const seq of KEYBOARD_SEQUENCES) {
    for (let i = 0; i <= seq.length - minRun; i += 1) {
      const sub = seq.slice(i, i + minRun);
      if (lower.includes(sub)) {
        return true;
      }
    }
  }
  return false;
}

function hasRepeatedCharsOrBlocks(text: string): boolean {
  if (/(.)\1{2,}/.test(text)) {
    return true;
  }
  if (/(.{2,4})\1{1,}/.test(text.toLowerCase())) {
    return true;
  }
  return false;
}

function hasYearOrDatePattern(text: string): boolean {
  return /(19\d{2}|20[0-3]\d)/.test(text);
}

function findPredictableWordMatches(text: string): string[] {
  const normalized = text
    .toLowerCase()
    .replace(/@/g, 'a')
    .replace(/4/g, 'a')
    .replace(/3/g, 'e')
    .replace(/1/g, 'i')
    .replace(/!/g, 'i')
    .replace(/0/g, 'o')
    .replace(/\$/g, 's')
    .replace(/5/g, 's');

  const matches: string[] = [];
  for (const token of COMMON_WEAK_TOKENS) {
    if (token.length >= 4 && normalized.includes(token)) {
      matches.push(token);
    }
  }
  return matches;
}

function estimateUniqueClasses(pw: string): number {
  let count = 0;
  if (/[a-zçáàâãéêíóôõú]/.test(pw)) count += 1;
  if (/[A-ZÇÁÀÂÃÉÊÍÓÔÕÚ]/.test(pw)) count += 1;
  if (/\d/.test(pw)) count += 1;
  if (/[^a-zA-Z0-9çÇáàâãéêíóôõúÁÀÂÃÉÊÍÓÔÕÚ\s]/.test(pw)) count += 1;
  if (/\s/.test(pw)) count += 1;
  return count;
}

function getLevelMeta(level: PasswordStrengthLevel): { label: string; meterPercent: number } {
  switch (level) {
    case 'muito_fraca':
      return { label: 'Muito fraca', meterPercent: 18 };
    case 'fraca':
      return { label: 'Fraca', meterPercent: 42 };
    case 'razoavel':
      return { label: 'Razoável', meterPercent: 68 };
    case 'robusta':
      return { label: 'Robusta', meterPercent: 95 };
  }
}

/**
 * Avalia uma palavra-passe fictícia segundo critérios pedagógicos:
 * comprimento, imprevisibilidade, padrões comuns, sequências e repetições.
 * Nunca trata a presença isolada de maiúsculas/números/símbolos como sinónimo de segurança.
 */
export function analyzeFictionalPassword(rawPassword: string): PasswordAnalysisResult {
  const pw = rawPassword;
  const length = pw.length;
  const hasLower = /[a-zçáàâãéêíóôõú]/.test(pw);
  const hasUpper = /[A-ZÇÁÀÂÃÉÊÍÓÔÕÚ]/.test(pw);
  const hasDigit = /\d/.test(pw);
  const hasSymbol = /[^a-zA-Z0-9çÇáàâãéêíóôõúÁÀÂÃÉÊÍÓÔÕÚ\s]/.test(pw);

  const trimmedLength = pw.trim().length;

  if (trimmedLength === 0) {
    const isWhitespaceOnly = length > 0;
    return {
      level: 'muito_fraca',
      label: 'Muito fraca',
      meterPercent: 0,
      length: 0,
      hasUpper: false,
      hasLower: false,
      hasDigit: false,
      hasSymbol: false,
      issues: [
        isWhitespaceOnly
          ? 'A entrada contém apenas espaços em branco ou tabulações e é considerada vazia ou inválida.'
          : 'Ainda não foi introduzida qualquer palavra-passe fictícia para análise.',
      ],
      suggestions: [
        isWhitespaceOnly
          ? 'Introduz caracteres válidos (letras, algarismos, símbolos ou várias palavras reais separadas por hífen ou espaço).'
          : 'Escreve uma palavra-passe fictícia ou experimenta os exemplos e geradores disponíveis.',
      ],
      stepByStep: [
        isWhitespaceOnly
          ? '1. Entrada inválida ou vazia: combinações constituídas apenas por espaços em branco ou tabulações não contêm caracteres úteis e não são aceites como palavra-passe válida, independentemente do comprimento.'
          : '1. Introduz uma combinação fictícia ou gera uma frase-passe para observar como o comprimento e a imprevisibilidade influenciam a robustez.',
      ],
    };
  }

  const issues: string[] = [];
  const suggestions: string[] = [];
  const stepByStep: string[] = [];

  const commonMatches = findPredictableWordMatches(pw);
  const hasSequence = hasSequentialChars(pw, 4);
  const hasRepetition = hasRepeatedCharsOrBlocks(pw);
  const hasYear = hasYearOrDatePattern(pw);
  const uniqueChars = new Set(pw).size;
  const isDigitsOnly = /^\d+$/.test(pw);
  const isLettersOnly = /^[a-zA-Z]+$/.test(pw);
  const wordSeparators = pw.trim().split(/[\s\-_.]+/).filter((part) => part.length >= 3);
  const looksLikeMultiWordPassphrase = wordSeparators.length >= 3 && length >= 16;

  const formatCharCount = (count: number) =>
    `${count} ${count === 1 ? 'caráter' : 'caracteres'}`;
  const formatDistinctCharCount = (count: number) =>
    `${count} ${count === 1 ? 'caráter distinto' : 'caracteres distintos'}`;
  const formatPositionCount = (count: number) =>
    `${count} ${count === 1 ? 'posição' : 'posições'}`;

  // Step 1: Length assessment
  if (length < 8) {
    issues.push(`Comprimento muito reduzido (${formatCharCount(length)}).`);
    suggestions.push('Aumenta o comprimento para pelo menos 12 a 16 caracteres.');
    stepByStep.push(
      `1. Comprimento (${formatCharCount(length)}): abaixo de 8 caracteres existem muito poucas combinações possíveis, mesmo com símbolos.`,
    );
  } else if (length < 12) {
    issues.push(`Comprimento curto (${formatCharCount(length)}) para contas importantes.`);
    suggestions.push('Prefere palavras-passe ou frases-passe com 14 ou mais caracteres.');
    stepByStep.push(
      `1. Comprimento (${formatCharCount(length)}): é um ponto de partida, mas ainda fica aquém do recomendado para contas escolares ou de correio eletrónico.`,
    );
  } else if (length < 16) {
    stepByStep.push(
      `1. Comprimento (${formatCharCount(length)}): bom comprimento base; acima de 15 caracteres a proteção contra tentativas automáticas cresce de forma significativa.`,
    );
  } else {
    stepByStep.push(
      `1. Comprimento (${formatCharCount(length)}): excelente comprimento, fator determinante para resistir a ataques por força bruta.`,
    );
  }

  // Step 2: Predictability, dictionaries, sequences & repetitions
  if (commonMatches.length > 0) {
    issues.push(
      'Contém termos ou expressões muito previsíveis (como nomes comuns, contexto escolar ou palavras de listas conhecidas).',
    );
    suggestions.push(
      'Evita palavras óbvias relacionadas com a escola, nomes próprios ou substituições simples como «@» por «a».',
    );
    stepByStep.push(
      `2. Previsibilidade: foram detetados padrões conhecidos («${commonMatches[0]}»). As ferramentas de ataque testam estas palavras e variações comuns em primeiro lugar.`,
    );
  } else {
    stepByStep.push(
      '2. Previsibilidade: não foram encontrados termos óbvios da lista de padrões mais comuns.',
    );
  }

  if (hasSequence) {
    issues.push('Inclui sequências previsíveis de teclado ou alfanuméricas (ex.: 1234, abcd ou qwerty).');
    suggestions.push('Substitui sequências ordenadas por escolhas independentes e imprevisíveis.');
    stepByStep.push(
      '3. Sequências: existem caracteres seguidos no teclado ou no alfabeto, o que reduz bastante a incerteza real.',
    );
  } else {
    stepByStep.push('3. Sequências: não foram detetadas sequências óbvias de teclado ou numéricas.');
  }

  if (hasRepetition || uniqueChars <= Math.max(2, Math.floor(length / 3))) {
    issues.push(
      length === 1
        ? 'Apresenta variedade mínima (apenas 1 caráter distinto).'
        : 'Apresenta elevada repetição de caracteres ou blocos iguais.',
    );
    suggestions.push('Usa maior variedade e evita repetir letras, algarismos ou sílabas seguidas.');
    stepByStep.push(
      `4. Repetição e variedade: apenas ${formatDistinctCharCount(uniqueChars)} em ${formatPositionCount(length)} ${uniqueChars === 1 ? 'reduz' : 'reduzem'} a imprevisibilidade.`,
    );
  } else {
    stepByStep.push(
      `4. Repetição e variedade: ${formatDistinctCharCount(uniqueChars)} ${uniqueChars === 1 ? 'distribuído' : 'distribuídos'} ao longo da palavra-passe.`,
    );
  }

  if (hasYear) {
    issues.push('Contém um número semelhante a um ano (ex.: 2024, 2025), padrão muito habitual.');
    suggestions.push('Evita terminar palavras-passe com anos, datas ou um ponto de exclamação.');
  }

  if (isDigitsOnly && length < 16) {
    issues.push('É composta apenas por algarismos, funcionando quase como um PIN longo.');
    suggestions.push('Combina várias palavras independentes ou mistura vários tipos de caracteres.');
  } else if (isLettersOnly && length < 14 && !looksLikeMultiWordPassphrase) {
    suggestions.push(
      'Se usares apenas letras, alonga para uma frase-passe com pelo menos 4 palavras aleatórias.',
    );
  }

  // Note specifically about the myth of "Upper + Digit + Symbol"
  if (
    hasUpper &&
    hasLower &&
    hasDigit &&
    hasSymbol &&
    (length < 12 || commonMatches.length > 0 || hasYear || hasSequence)
  ) {
    stepByStep.push(
      '5. Regra importante: ter maiúsculas, números e símbolos não torna uma palavra-passe segura se for curta ou baseada numa palavra previsível.',
    );
  } else if (looksLikeMultiWordPassphrase) {
    stepByStep.push(
      '5. Estrutura de frase-passe: combinar várias palavras independentes oferece comprimento elevado sem dificultar a memorização.',
    );
  } else {
    const classCount = estimateUniqueClasses(pw);
    stepByStep.push(
      `5. Diversidade de conjuntos: ${classCount} ${
        classCount === 1
          ? 'tipo de caráter presente — útil quando somado'
          : 'tipos de caracteres presentes — úteis quando somados'
      } ao comprimento e à aleatoriedade.`,
    );
  }

  // Pedagogical classification scoring
  let points = 0;
  if (length >= 16) points += 4;
  else if (length >= 12) points += 3;
  else if (length >= 8) points += 1;
  else points += 0;

  if (looksLikeMultiWordPassphrase) points += 2;
  if (uniqueChars >= 10) points += 2;
  else if (uniqueChars >= 6) points += 1;
  if (estimateUniqueClasses(pw) >= 3 && length >= 12) points += 1;

  // Heavy penalties for predictable patterns
  if (commonMatches.length > 0) points -= 3;
  if (hasSequence) points -= 2;
  if (hasRepetition) points -= 2;
  if (hasYear) points -= 1;
  if (isDigitsOnly) points -= 2;

  let level: PasswordStrengthLevel;
  if (length < 8 || points <= 1 || (commonMatches.length > 0 && length < 14)) {
    level = 'muito_fraca';
  } else if (length < 11 || points <= 3 || (hasSequence && length < 15)) {
    level = 'fraca';
  } else if (length < 14 || points <= 5 || commonMatches.length > 0 || hasYear) {
    level = 'razoavel';
  } else {
    level = 'robusta';
  }

  if (level === 'robusta' && issues.length === 0) {
    suggestions.push(
      'Mantém esta palavra-passe exclusiva para uma única conta e ativa um segundo fator de autenticação.',
    );
  }

  const meta = getLevelMeta(level);
  return {
    level,
    label: meta.label,
    meterPercent: meta.meterPercent,
    length,
    hasUpper,
    hasLower,
    hasDigit,
    hasSymbol,
    issues,
    suggestions,
    stepByStep,
  };
}

export function generateCryptoPassword(options: PasswordGenOptions): string {
  if (!Number.isFinite(options.length)) {
    throw new Error('O comprimento da palavra-passe deve ser um número válido.');
  }
  const safeLength = Math.min(32, Math.max(8, Math.round(options.length)));
  const pools: string[] = [];
  if (options.includeUpper) pools.push('ABCDEFGHJKLMNPQRSTUVWXYZ');
  if (options.includeLower) pools.push('abcdefghijkmnopqrstuvwxyz');
  if (options.includeDigits) pools.push('23456789');
  if (options.includeSymbols) pools.push('!@#$%&*?-_+=');

  if (pools.length === 0) {
    throw new Error('Seleciona pelo menos um conjunto de caracteres para gerar a palavra-passe.');
  }

  const chars: string[] = [];
  // Garante pelo menos um caráter de cada conjunto selecionado
  for (const pool of pools) {
    if (chars.length < safeLength) {
      chars.push(pool[getCryptoRandomInt(pool.length)]);
    }
  }

  const combinedPool = pools.join('');
  while (chars.length < safeLength) {
    chars.push(combinedPool[getCryptoRandomInt(combinedPool.length)]);
  }

  return shuffleWithCrypto(chars).join('');
}

export function generateCryptoPassphrase(options: PassphraseGenOptions): string {
  if (!Number.isFinite(options.wordCount)) {
    throw new Error('O número de palavras da frase-passe deve ser um número válido.');
  }
  const safeWords = Math.min(7, Math.max(3, Math.round(options.wordCount)));
  const picked: string[] = [];
  const usedIndices = new Set<number>();

  while (picked.length < safeWords) {
    const idx = getCryptoRandomInt(PORTUGUESE_PASSPHRASE_WORDS.length);
    if (usedIndices.has(idx) && usedIndices.size < PORTUGUESE_PASSPHRASE_WORDS.length) {
      continue;
    }
    usedIndices.add(idx);
    let word = PORTUGUESE_PASSPHRASE_WORDS[idx];
    if (options.capitalize) {
      word = word.charAt(0).toUpperCase() + word.slice(1);
    }
    picked.push(word);
  }

  if (options.appendDigit) {
    const suffixNumber = 10 + getCryptoRandomInt(90);
    picked[picked.length - 1] = `${picked[picked.length - 1]}${suffixNumber}`;
  }

  return picked.join(options.separator);
}

export function selectChallengeQuestions(
  bank: readonly ChallengeQuestion[],
  difficulty: ChallengeDifficulty,
  count = 10,
): ChallengeQuestion[] {
  const filtered = bank.filter((q) => q.difficulty === difficulty);
  return shuffleWithCrypto(filtered).slice(0, Math.min(count, filtered.length));
}

export function computeChallengeSummary(
  difficulty: ChallengeDifficulty,
  questions: readonly ChallengeQuestion[],
  answers: Readonly<Record<string, number>>,
): ChallengeSummary {
  const answeredQuestions = questions.filter((q) => typeof answers[q.id] === 'number');
  const correctQuestions = answeredQuestions.filter((q) => answers[q.id] === q.correctIndex);
  const incorrectQuestions = answeredQuestions.filter((q) => answers[q.id] !== q.correctIndex);

  const demonstratedTopics = Array.from(new Set(correctQuestions.map((q) => q.topic)));
  const topicsToReview = Array.from(new Set(incorrectQuestions.map((q) => q.topic)));

  const recommendations: string[] = [];
  if (topicsToReview.length > 0) {
    recommendations.push(
      `Revê as boas práticas ligadas a: ${topicsToReview.slice(0, 3).join(', ')}.`,
    );
  }
  recommendations.push(
    'Adota frases-passe longas e únicas para cada serviço escolar e pessoal, guardadas num gestor fiável.',
  );
  recommendations.push(
    'Ativa autenticação multifator resistente a phishing sempre que disponível e rejeita pedidos inesperados.',
  );

  return {
    difficulty,
    totalAnswered: answeredQuestions.length,
    totalCorrect: correctQuestions.length,
    demonstratedTopics,
    topicsToReview,
    recommendations,
  };
}
