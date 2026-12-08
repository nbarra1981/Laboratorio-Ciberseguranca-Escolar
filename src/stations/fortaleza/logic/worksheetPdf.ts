import { jsPDF } from 'jspdf';
import type { GeneratedWorksheet } from './fortalezaTypes';
import {
  getOptionLetter,
  getWorksheetDifficultyLabel,
  getWorksheetFormatLabel,
} from './worksheetLogic';

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const MARGIN_X = 15;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2; // 180 mm
const CONTENT_TOP_Y = 20;
const CONTENT_BOTTOM_Y = 278;

const COLOR_PRIMARY: [number, number, number] = [3, 105, 161]; // #0369a1
const COLOR_DARK: [number, number, number] = [2, 6, 23]; // #020617
const COLOR_INK: [number, number, number] = [15, 23, 42]; // #0f172a
const COLOR_TEXT: [number, number, number] = [30, 41, 59]; // #1e293b
const COLOR_MUTED: [number, number, number] = [71, 85, 105]; // #475569
const COLOR_BORDER: [number, number, number] = [203, 213, 225]; // #cbd5e1
const COLOR_LINE: [number, number, number] = [148, 163, 184]; // #94a3b8
const COLOR_SURFACE: [number, number, number] = [248, 250, 252]; // #f8fafc
const COLOR_ACCENT_BG: [number, number, number] = [240, 249, 255]; // #f0f9ff
const COLOR_SUCCESS: [number, number, number] = [15, 118, 110]; // #0f766e

const FONT_NAME = 'LiberationSans';

async function registerPortugueseFonts(doc: jsPDF): Promise<void> {
  const { LIBERATION_SANS_REGULAR_B64, LIBERATION_SANS_BOLD_B64 } = await import(
    './worksheetPdfFonts'
  );
  doc.addFileToVFS('LiberationSans-Regular.ttf', LIBERATION_SANS_REGULAR_B64);
  doc.addFont('LiberationSans-Regular.ttf', FONT_NAME, 'normal');
  doc.addFileToVFS('LiberationSans-Bold.ttf', LIBERATION_SANS_BOLD_B64);
  doc.addFont('LiberationSans-Bold.ttf', FONT_NAME, 'bold');
}

function drawRunningHeadersAndFooters(doc: jsPDF): void {
  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    doc.setPage(page);

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Laboratório de Cibersegurança Escolar · Estação 4', MARGIN_X, 11);
    doc.text('A Fortaleza Digital — Ficha de Exercícios', PAGE_WIDTH - MARGIN_X, 11, {
      align: 'right',
    });

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.25);
    doc.line(MARGIN_X, 13.5, PAGE_WIDTH - MARGIN_X, 13.5);

    doc.line(MARGIN_X, PAGE_HEIGHT - 14.5, PAGE_WIDTH - MARGIN_X, PAGE_HEIGHT - 14.5);
    doc.setTextColor(...COLOR_MUTED);
    doc.text('Documento pedagógico para impressão em papel', MARGIN_X, PAGE_HEIGHT - 9.5);
    doc.setFont(FONT_NAME, 'bold');
    doc.setTextColor(...COLOR_TEXT);
    doc.text(`Página ${page} de ${totalPages}`, PAGE_WIDTH - MARGIN_X, PAGE_HEIGHT - 9.5, {
      align: 'right',
    });
  }
}

function drawDocumentHeader(doc: jsPDF, worksheet: GeneratedWorksheet): number {
  let y = CONTENT_TOP_Y;

  // Meta box on top right
  const metaBoxW = 42;
  const metaBoxH = 13;
  const metaBoxX = PAGE_WIDTH - MARGIN_X - metaBoxW;
  doc.setFillColor(...COLOR_ACCENT_BG);
  doc.setDrawColor(...COLOR_PRIMARY);
  doc.setLineWidth(0.35);
  doc.roundedRect(metaBoxX, y - 2, metaBoxW, metaBoxH, 1.8, 1.8, 'FD');

  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text(`Nível: ${worksheet.difficultyLabel}`, metaBoxX + 3, y + 3);
  doc.text(`Questões: ${worksheet.questionCount}`, metaBoxX + 3, y + 8);

  // Title block
  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_PRIMARY);
  doc.text('LABORATÓRIO DE CIBERSEGURANÇA ESCOLAR', MARGIN_X, y + 1);

  doc.setFontSize(17);
  doc.setTextColor(...COLOR_DARK);
  doc.text('Estação 4 — A Fortaleza Digital', MARGIN_X, y + 7.5);

  doc.setFont(FONT_NAME, 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...COLOR_MUTED);
  doc.text('Ficha de Exercícios · Desafio da Fortaleza', MARGIN_X, y + 12.8);

  y += 17.5;

  // Student info box (Nome / Data)
  doc.setDrawColor(...COLOR_LINE);
  doc.setLineWidth(0.3);
  doc.roundedRect(MARGIN_X, y, CONTENT_WIDTH, 10, 1.5, 1.5, 'S');

  doc.setFont(FONT_NAME, 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...COLOR_INK);
  doc.text('Nome:', MARGIN_X + 3.5, y + 6.3);
  doc.setDrawColor(...COLOR_MUTED);
  doc.line(MARGIN_X + 16, y + 6.7, MARGIN_X + 124, y + 6.7);

  doc.text('Data:', MARGIN_X + 130, y + 6.3);
  doc.setFont(FONT_NAME, 'normal');
  doc.setTextColor(...COLOR_MUTED);
  doc.text('____ / ____ / ________', MARGIN_X + 141, y + 6.3);

  y += 13;

  // Instructions callout
  const instructionsText =
    'Instruções: Lê atentamente cada questão, assinala a opção que consideras mais segura (caixa à esquerda) e utiliza as linhas abaixo de cada pergunta para registares a tua resposta ou uma breve justificação.';
  doc.setFont(FONT_NAME, 'normal');
  doc.setFontSize(8.8);
  const instLines = doc.splitTextToSize(instructionsText, CONTENT_WIDTH - 8) as string[];
  const instBoxH = instLines.length * 4 + 4;

  doc.setFillColor(...COLOR_SURFACE);
  doc.rect(MARGIN_X, y, CONTENT_WIDTH, instBoxH, 'F');
  doc.setFillColor(...COLOR_PRIMARY);
  doc.rect(MARGIN_X, y, 1.2, instBoxH, 'F');

  doc.setTextColor(...COLOR_TEXT);
  doc.text(instLines, MARGIN_X + 4, y + 4.8);

  y += instBoxH + 3.5;

  doc.setDrawColor(...COLOR_INK);
  doc.setLineWidth(0.5);
  doc.line(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y);

  return y + 5.5;
}

export async function generateWorksheetPdfBlob(worksheet: GeneratedWorksheet): Promise<Blob> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  await registerPortugueseFonts(doc);

  let y = drawDocumentHeader(doc, worksheet);

  worksheet.items.forEach((item, idx) => {
    const q = item.question;
    const promptLineHeight = 4.6;
    const optionLineHeight = 4.2;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(10);
    const promptLines = doc.splitTextToSize(
      `${item.number}. ${q.prompt}`,
      CONTENT_WIDTH,
    ) as string[];

    const metaText = `${getWorksheetFormatLabel(q.format)} · Tema: ${q.topic}${
      worksheet.difficulty === 'misto'
        ? ` · Nível: ${getWorksheetDifficultyLabel(q.difficulty)}`
        : ''
    }`;

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(9.2);
    const wrappedOptions = q.options.map((option, optIdx) => {
      const letter = getOptionLetter(optIdx);
      return doc.splitTextToSize(`${letter}) ${option}`, CONTENT_WIDTH - 10) as string[];
    });

    const optionsHeight = wrappedOptions.reduce(
      (sum, lines) => sum + lines.length * optionLineHeight + 1.1,
      0,
    );
    const answerBoxHeight = 16.5;
    const totalBlockHeight =
      promptLines.length * promptLineHeight +
      4.8 + // meta
      optionsHeight +
      1.8 +
      answerBoxHeight +
      5.5; // bottom padding + separator

    if (y + totalBlockHeight > CONTENT_BOTTOM_Y) {
      doc.addPage();
      y = CONTENT_TOP_Y;
    }

    // Question prompt
    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...COLOR_DARK);
    doc.text(promptLines, MARGIN_X, y);
    y += promptLines.length * promptLineHeight;

    // Question meta
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(metaText, MARGIN_X + 4, y + 0.5);
    y += 5;

    // Options with drawn square checkboxes
    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(...COLOR_INK);
    wrappedOptions.forEach((optLines) => {
      doc.setDrawColor(...COLOR_TEXT);
      doc.setLineWidth(0.3);
      doc.rect(MARGIN_X + 4, y - 3.1, 3.2, 3.2);
      doc.text(optLines, MARGIN_X + 9.2, y);
      y += optLines.length * optionLineHeight + 1.1;
    });

    y += 1.2;

    // Answer box with writing lines
    const boxX = MARGIN_X + 4;
    const boxW = CONTENT_WIDTH - 4;
    doc.setFillColor(250, 250, 250);
    doc.setDrawColor(...COLOR_LINE);
    doc.setLineWidth(0.25);
    doc.roundedRect(boxX, y, boxW, answerBoxHeight, 1.4, 1.4, 'FD');

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...COLOR_TEXT);
    doc.text('Resposta:', boxX + 3, y + 4.5);
    doc.setDrawColor(...COLOR_MUTED);
    doc.line(boxX + 19, y + 4.9, boxX + 36, y + 4.9);

    doc.text('Nota / Justificação:', boxX + 42, y + 4.5);

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.25);
    doc.line(boxX + 3, y + 9.8, boxX + boxW - 3, y + 9.8);
    doc.line(boxX + 3, y + 14.3, boxX + boxW - 3, y + 14.3);

    y += answerBoxHeight + 2.8;

    if (idx < worksheet.items.length - 1) {
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.25);
      doc.line(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y);
      y += 4.2;
    }
  });

  // Solutions in separate page(s)
  if (worksheet.includeSolutions) {
    doc.addPage();
    y = CONTENT_TOP_Y;

    doc.setFont(FONT_NAME, 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text('LABORATÓRIO DE CIBERSEGURANÇA ESCOLAR · ESTAÇÃO 4 — A FORTALEZA DIGITAL', MARGIN_X, y);
    y += 5.5;

    doc.setFontSize(14.5);
    doc.setTextColor(...COLOR_DARK);
    doc.text('Soluções e Justificações', MARGIN_X, y);
    y += 5;

    doc.setFont(FONT_NAME, 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(
      `Nível: ${worksheet.difficultyLabel} · ${worksheet.questionCount} questões`,
      MARGIN_X,
      y,
    );
    y += 3.2;

    doc.setDrawColor(...COLOR_INK);
    doc.setLineWidth(0.45);
    doc.line(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y);
    y += 5.5;

    worksheet.items.forEach((item, idx) => {
      const q = item.question;
      const correctLetter = getOptionLetter(q.correctIndex);
      const correctText = q.options[q.correctIndex] ?? '';

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(9.8);
      const ansLines = doc.splitTextToSize(
        `Questão ${item.number}: ${correctLetter}) ${correctText}`,
        CONTENT_WIDTH,
      ) as string[];

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(9);
      const expLines = doc.splitTextToSize(
        `Justificação: ${q.explanation}`,
        CONTENT_WIDTH,
      ) as string[];
      const pracLines = doc.splitTextToSize(
        `Boa prática: ${q.bestPractice}`,
        CONTENT_WIDTH,
      ) as string[];

      const solHeight =
        ansLines.length * 4.4 + expLines.length * 4.1 + pracLines.length * 4.1 + 5.5;

      if (y + solHeight > CONTENT_BOTTOM_Y) {
        doc.addPage();
        y = CONTENT_TOP_Y;
      }

      doc.setFont(FONT_NAME, 'bold');
      doc.setFontSize(9.8);
      doc.setTextColor(...COLOR_DARK);
      doc.text(ansLines, MARGIN_X, y);
      y += ansLines.length * 4.4 + 0.6;

      doc.setFont(FONT_NAME, 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...COLOR_TEXT);
      doc.text(expLines, MARGIN_X, y);
      y += expLines.length * 4.1 + 0.5;

      doc.setTextColor(...COLOR_SUCCESS);
      doc.text(pracLines, MARGIN_X, y);
      y += pracLines.length * 4.1 + 2.2;

      if (idx < worksheet.items.length - 1) {
        doc.setDrawColor(...COLOR_BORDER);
        doc.setLineWidth(0.25);
        doc.line(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y);
        y += 3.8;
      }
    });
  }

  drawRunningHeadersAndFooters(doc);

  return doc.output('blob');
}
