import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PORTUGUESE_PASSPHRASE_WORDS,
  analyzeFictionalPassword,
  computeChallengeSummary,
  generateCryptoPassphrase,
  generateCryptoPassword,
  getCryptoRandomInt,
  selectChallengeQuestions,
} from './fortalezaLogic';
import { CHALLENGE_QUESTION_BANK } from '../data/fortalezaData';

test('getCryptoRandomInt generates integers strictly within [0, maxExclusive[', () => {
  for (let i = 0; i < 200; i += 1) {
    const val = getCryptoRandomInt(17);
    assert.ok(Number.isInteger(val));
    assert.ok(val >= 0 && val < 17);
  }
});

test('analyzeFictionalPassword rejects short or predictable passwords even when containing upper, digit, and symbol', () => {
  const shortPredictable = analyzeFictionalPassword('Escola2025!');
  assert.notEqual(shortPredictable.level, 'robusta');
  assert.ok(shortPredictable.issues.length > 0);
  assert.ok(shortPredictable.stepByStep.length >= 4);

  const sequence = analyzeFictionalPassword('qwerty1234');
  assert.equal(sequence.level, 'muito_fraca');

  const trivial = analyzeFictionalPassword('123456');
  assert.equal(trivial.level, 'muito_fraca');

  const strongPassphrase = analyzeFictionalPassword('farol-caderno-pinheiro-bussola');
  assert.equal(strongPassphrase.level, 'robusta');

  const spacedPassphrase = analyzeFictionalPassword('farol caderno pinheiro bussola');
  assert.equal(spacedPassphrase.level, 'robusta');
});

test('analyzeFictionalPassword treats empty and whitespace-only inputs as empty/invalid without rewarding length', () => {
  for (const input of ['', ' ', ' '.repeat(16), '\t'.repeat(16), ' \n\t ']) {
    const result = analyzeFictionalPassword(input);
    assert.equal(result.level, 'muito_fraca');
    assert.equal(result.label, 'Muito fraca');
    assert.equal(result.meterPercent, 0);
    assert.equal(result.length, 0);
    assert.ok(result.issues.length > 0);
    assert.ok(!result.stepByStep[0].includes('excelente comprimento'));
  }
});

test('analyzeFictionalPassword uses consistent singular phrasing for 1-character passwords', () => {
  const oneChar = analyzeFictionalPassword('A');
  assert.equal(oneChar.length, 1);
  assert.equal(oneChar.level, 'muito_fraca');
  const allText = [...oneChar.issues, ...oneChar.stepByStep].join(' ');
  assert.ok(oneChar.issues.some((i) => i.includes('1 caráter')));
  assert.ok(oneChar.stepByStep.some((s) => s.includes('1 caráter')));
  assert.ok(oneChar.stepByStep.some((s) => s.includes('1 posição')));
  assert.ok(!allText.includes('1 caracteres'));
  assert.ok(!allText.includes('1 posições'));
});

test('generateCryptoPassword respects requested length and enabled character sets', () => {
  const pw = generateCryptoPassword({
    length: 18,
    includeUpper: true,
    includeLower: true,
    includeDigits: true,
    includeSymbols: true,
  });
  assert.equal(pw.length, 18);
  assert.match(pw, /[A-Z]/);
  assert.match(pw, /[a-z]/);
  assert.match(pw, /[0-9]/);
  assert.match(pw, /[!@#$%&*?\-_+=]/);

  assert.throws(
    () =>
      generateCryptoPassword({
        length: 16,
        includeUpper: false,
        includeLower: false,
        includeDigits: false,
        includeSymbols: false,
      }),
    /pelo menos um conjunto/,
  );
  assert.throws(
    () =>
      generateCryptoPassword({
        length: Number.NaN,
        includeUpper: true,
        includeLower: true,
        includeDigits: true,
        includeSymbols: true,
      }),
    /número válido/,
  );
  assert.throws(
    () =>
      generateCryptoPassword({
        length: Number.POSITIVE_INFINITY,
        includeUpper: true,
        includeLower: true,
        includeDigits: true,
        includeSymbols: true,
      }),
    /número válido/,
  );
});

test('generateCryptoPassphrase draws words from local Portuguese wordlist with requested count', () => {
  assert.ok(PORTUGUESE_PASSPHRASE_WORDS.length >= 120);
  const phrase = generateCryptoPassphrase({
    wordCount: 4,
    separator: '-',
    capitalize: false,
    appendDigit: false,
  });
  const parts = phrase.split('-');
  assert.equal(parts.length, 4);
  for (const part of parts) {
    assert.ok(PORTUGUESE_PASSPHRASE_WORDS.includes(part));
  }

  assert.throws(
    () =>
      generateCryptoPassphrase({
        wordCount: Number.NaN,
        separator: '-',
        capitalize: false,
        appendDigit: false,
      }),
    /número válido/,
  );
  assert.throws(
    () =>
      generateCryptoPassphrase({
        wordCount: Number.NEGATIVE_INFINITY,
        separator: '-',
        capitalize: false,
        appendDigit: false,
      }),
    /número válido/,
  );
});

test('CHALLENGE_QUESTION_BANK has at least 30 questions balanced across all 3 difficulties', () => {
  assert.ok(CHALLENGE_QUESTION_BANK.length >= 30);
  const ini = CHALLENGE_QUESTION_BANK.filter((q) => q.difficulty === 'iniciado');
  const med = CHALLENGE_QUESTION_BANK.filter((q) => q.difficulty === 'intermedio');
  const ava = CHALLENGE_QUESTION_BANK.filter((q) => q.difficulty === 'avancado');
  assert.ok(ini.length >= 10);
  assert.ok(med.length >= 10);
  assert.ok(ava.length >= 10);

  const selected = selectChallengeQuestions(CHALLENGE_QUESTION_BANK, 'intermedio', 10);
  assert.equal(selected.length, 10);
  const uniqueIds = new Set(selected.map((q) => q.id));
  assert.equal(uniqueIds.size, 10);

  const answers: Record<string, number> = {};
  selected.forEach((q, idx) => {
    answers[q.id] = idx < 7 ? q.correctIndex : (q.correctIndex + 1) % q.options.length;
  });
  const summary = computeChallengeSummary('intermedio', selected, answers);
  assert.equal(summary.totalAnswered, 10);
  assert.equal(summary.totalCorrect, 7);
  assert.ok(summary.demonstratedTopics.length > 0);
});
