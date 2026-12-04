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
