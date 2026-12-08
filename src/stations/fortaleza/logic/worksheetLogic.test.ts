import test from 'node:test';
import assert from 'node:assert/strict';
import { inflateRawSync } from 'node:zlib';
import { CHALLENGE_QUESTION_BANK } from '../data/fortalezaData';
import { generateWorksheetDocxBlob } from './worksheetDocx';
import {
  buildWorksheetFilename,
  buildWorksheetPdfFilename,
  clampQuestionCountToBank,
  generateExerciseWorksheet,
  getMaxAvailableCount,
  getOptionLetter,
  getSelectableQuestionCounts,
} from './worksheetLogic';
import { generateWorksheetPdfBlob } from './worksheetPdf';

/**
 * Lê entradas de um ficheiro ZIP (.docx OOXML) em memória usando apenas node:zlib,
 * permitindo validar a estrutura real do documento Word gerado.
 */
function readZipEntries(buffer: Buffer): Record<string, string> {
  const entries: Record<string, string> = {};
  // Locate End of Central Directory record (signature 0x06054b50)
  let eocdOffset = -1;
  for (let i = buffer.length - 22; i >= Math.max(0, buffer.length - 65557); i -= 1) {
    if (buffer.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  assert.ok(eocdOffset >= 0, 'EOCD signature missing from DOCX ZIP archive');

  const totalEntries = buffer.readUInt16LE(eocdOffset + 10);
  let cdOffset = buffer.readUInt32LE(eocdOffset + 16);

  for (let idx = 0; idx < totalEntries; idx += 1) {
    assert.equal(buffer.readUInt32LE(cdOffset), 0x02014b50);
    const compressionMethod = buffer.readUInt16LE(cdOffset + 10);
    const compressedSize = buffer.readUInt32LE(cdOffset + 20);
    const nameLen = buffer.readUInt16LE(cdOffset + 28);
    const extraLen = buffer.readUInt16LE(cdOffset + 30);
    const commentLen = buffer.readUInt16LE(cdOffset + 32);
    const localHeaderOffset = buffer.readUInt32LE(cdOffset + 42);
    const fileName = buffer.toString('utf8', cdOffset + 46, cdOffset + 46 + nameLen);

    assert.equal(buffer.readUInt32LE(localHeaderOffset), 0x04034b50);
    const localNameLen = buffer.readUInt16LE(localHeaderOffset + 26);
    const localExtraLen = buffer.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
    const rawSlice = buffer.subarray(dataStart, dataStart + compressedSize);

    let contentBuf: Buffer;
    if (compressionMethod === 0) {
      contentBuf = rawSlice;
    } else if (compressionMethod === 8) {
      contentBuf = inflateRawSync(rawSlice);
    } else {
      throw new Error(`Unsupported ZIP compression method: ${compressionMethod}`);
    }

    if (fileName.endsWith('.xml') || fileName.endsWith('.rels')) {
      entries[fileName] = contentBuf.toString('utf8');
    }
    cdOffset += 46 + nameLen + extraLen + commentLen;
  }

  return entries;
}

test('worksheet selectable question counts respect available questions per difficulty', () => {
  assert.equal(getMaxAvailableCount(CHALLENGE_QUESTION_BANK, 'iniciado'), 20);
  assert.equal(getMaxAvailableCount(CHALLENGE_QUESTION_BANK, 'intermedio'), 20);
  assert.equal(getMaxAvailableCount(CHALLENGE_QUESTION_BANK, 'avancado'), 20);
  assert.equal(getMaxAvailableCount(CHALLENGE_QUESTION_BANK, 'misto'), 60);

  const ids = new Set(CHALLENGE_QUESTION_BANK.map((q) => q.id));
  assert.equal(ids.size, 60);
  for (const q of CHALLENGE_QUESTION_BANK) {
    assert.ok(q.prompt.trim().length > 0);
    assert.ok(q.explanation.trim().length > 0);
    assert.ok(q.bestPractice.trim().length > 0);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
  }

  const initOptions = getSelectableQuestionCounts(CHALLENGE_QUESTION_BANK, 'iniciado');
  assert.deepEqual(
    initOptions.filter((o) => o.available).map((o) => o.count),
    [5, 10, 15, 20],
  );
  assert.deepEqual(
    initOptions.filter((o) => !o.available).map((o) => o.count),
    [30, 60],
  );

  const mistoOptions = getSelectableQuestionCounts(CHALLENGE_QUESTION_BANK, 'misto');
  assert.deepEqual(
    mistoOptions.filter((o) => o.available).map((o) => o.count),
    [5, 10, 15, 20, 30, 60],
  );

  assert.equal(clampQuestionCountToBank(30, CHALLENGE_QUESTION_BANK, 'avancado'), 20);
  assert.equal(clampQuestionCountToBank(60, CHALLENGE_QUESTION_BANK, 'avancado'), 20);
  assert.equal(clampQuestionCountToBank(60, CHALLENGE_QUESTION_BANK, 'misto'), 60);
});

test('generateExerciseWorksheet selects unique questions matching difficulty and sequential numbers', () => {
  const initWorksheet = generateExerciseWorksheet(CHALLENGE_QUESTION_BANK, {
    difficulty: 'intermedio',
    questionCount: 10,
    includeSolutions: true,
  });

  assert.equal(initWorksheet.items.length, 10);
  assert.equal(initWorksheet.questionCount, 10);
  assert.equal(initWorksheet.difficultyLabel, 'Intermédio');
  const ids = new Set(initWorksheet.items.map((item) => item.question.id));
  assert.equal(ids.size, 10);
  initWorksheet.items.forEach((item, idx) => {
    assert.equal(item.number, idx + 1);
    assert.equal(item.question.difficulty, 'intermedio');
  });

  const mistoWorksheet = generateExerciseWorksheet(CHALLENGE_QUESTION_BANK, {
    difficulty: 'misto',
    questionCount: 60,
    includeSolutions: false,
  });
  assert.equal(mistoWorksheet.items.length, 60);
  assert.equal(new Set(mistoWorksheet.items.map((item) => item.question.id)).size, 60);
  assert.equal(
    buildWorksheetFilename(mistoWorksheet),
    'ficha-exercicios-fortaleza-digital-misto-60q.docx',
  );
});

test('generateWorksheetDocxBlob builds a valid A4 OOXML .docx with headers, footers, pagination, and exact matching solutions', async () => {
  const worksheet = generateExerciseWorksheet(CHALLENGE_QUESTION_BANK, {
    difficulty: 'misto',
    questionCount: 15,
    includeSolutions: true,
  });

  const blob = await generateWorksheetDocxBlob(worksheet);
  assert.ok(blob.size > 5000);
  const bytes = Buffer.from(await blob.arrayBuffer());
  assert.equal(bytes.readUInt32LE(0), 0x04034b50, 'Must be a valid PK ZIP OOXML archive');

  const xmlEntries = readZipEntries(bytes);
  assert.ok(xmlEntries['[Content_Types].xml']);
  assert.ok(xmlEntries['word/document.xml']);
  assert.ok(xmlEntries['word/header1.xml']);
  assert.ok(xmlEntries['word/footer1.xml']);

  const docXml = xmlEntries['word/document.xml'];
  // A4 page size in twips: 210mm x 297mm -> 11906 x 16838 twips (docx uses Math.floor/round ~11905-11907 / 16837-16840)
  assert.match(docXml, /w:pgSz[^>]*w:w="1190[567]"[^>]*w:h="1683[789]"/);
  assert.ok(docXml.includes('LABORATÓRIO DE CIBERSEGURANÇA ESCOLAR'));
  assert.ok(docXml.includes('Estação 4 — A Fortaleza Digital'));
  assert.ok(docXml.includes('Nome: '));
  assert.ok(docXml.includes('Data: '));
  assert.ok(docXml.includes('Soluções e Justificações'));
  assert.ok(docXml.includes('<w:pageBreakBefore/>'));

  // Verify every single question and matching numbered solution is present in OOXML
  for (const item of worksheet.items) {
    assert.ok(docXml.includes(`${item.number}. `), `Missing question number ${item.number}`);
    const correctLetter = getOptionLetter(item.question.correctIndex);
    const correctOption = item.question.options[item.question.correctIndex];
    assert.ok(
      docXml.includes(`Questão ${item.number}: `),
      `Missing solution header for Questão ${item.number}`,
    );
    assert.ok(
      docXml.includes(`${correctLetter}) `),
      `Missing correct letter for Questão ${item.number}`,
    );
    assert.ok(
      docXml.includes(correctOption.slice(0, 20)),
      `Missing correct option text for Questão ${item.number}`,
    );
  }

  const headerXml = xmlEntries['word/header1.xml'];
  assert.ok(headerXml.includes('Laboratório de Cibersegurança Escolar'));
  assert.ok(headerXml.includes('Estação 4 — A Fortaleza Digital'));

  const footerXml = xmlEntries['word/footer1.xml'];
  assert.ok(footerXml.includes('Página '));
  assert.ok(footerXml.includes('PAGE'));
  assert.ok(footerXml.includes('NUMPAGES'));
});

test('generateWorksheetDocxBlob omits solutions page when includeSolutions is false', async () => {
  const worksheet = generateExerciseWorksheet(CHALLENGE_QUESTION_BANK, {
    difficulty: 'iniciado',
    questionCount: 5,
    includeSolutions: false,
  });

  const blob = await generateWorksheetDocxBlob(worksheet);
  const xmlEntries = readZipEntries(Buffer.from(await blob.arrayBuffer()));
  const docXml = xmlEntries['word/document.xml'];
  assert.ok(!docXml.includes('Soluções e Justificações'));
  assert.ok(!docXml.includes('<w:pageBreakBefore/>'));
});

test('generateWorksheetPdfBlob builds a valid A4 PDF with separate solutions pages', async () => {
  const withSolutions = generateExerciseWorksheet(CHALLENGE_QUESTION_BANK, {
    difficulty: 'iniciado',
    questionCount: 10,
    includeSolutions: true,
  });
  assert.equal(
    buildWorksheetPdfFilename(withSolutions),
    'ficha-exercicios-fortaleza-digital-iniciado-10q.pdf',
  );

  const pdfBlob = await generateWorksheetPdfBlob(withSolutions);
  assert.ok(pdfBlob.size > 10000);
  const pdfBytes = Buffer.from(await pdfBlob.arrayBuffer());
  assert.equal(pdfBytes.subarray(0, 5).toString('ascii'), '%PDF-');
  const pdfAscii = pdfBytes.toString('latin1');
  // A4 in PDF points is ~595.28 x 841.89
  assert.match(pdfAscii, /595\.2[78]\d*\s+841\.8[89]\d*/);

  const withoutSolutions = { ...withSolutions, includeSolutions: false };
  const pdfNoSolBlob = await generateWorksheetPdfBlob(withoutSolutions);
  const noSolAscii = Buffer.from(await pdfNoSolBlob.arrayBuffer()).toString('latin1');
  const pagesWithSol = (pdfAscii.match(/\/Type\s*\/Page\b/g) ?? []).length;
  const pagesWithoutSol = (noSolAscii.match(/\/Type\s*\/Page\b/g) ?? []).length;
  assert.ok(pagesWithSol > pagesWithoutSol);
});
