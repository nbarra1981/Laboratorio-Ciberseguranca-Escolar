import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeadingLevel,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
  convertMillimetersToTwip,
} from 'docx';
import type { GeneratedWorksheet } from './fortalezaTypes';
import {
  getOptionLetter,
  getWorksheetDifficultyLabel,
  getWorksheetFormatLabel,
} from './worksheetLogic';

const COLOR_PRIMARY = '0369A1';
const COLOR_INK = '0F172A';
const COLOR_TEXT = '1E293B';
const COLOR_MUTED = '475569';
const COLOR_BORDER = 'CBD5E1';
const COLOR_SURFACE = 'F8FAFC';
const COLOR_ACCENT_SURFACE = 'F0F9FF';
const COLOR_SUCCESS = '0F766E';

function createHeaderFooterTable(leftText: string, rightRuns: TextRun[], isHeader: boolean): Table {
  const borderStyle = {
    style: BorderStyle.SINGLE,
    size: 4,
    color: COLOR_BORDER,
  };
  const noneBorder = {
    style: BorderStyle.NONE,
    size: 0,
    color: 'FFFFFF',
  };

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: isHeader ? noneBorder : borderStyle,
      bottom: isHeader ? borderStyle : noneBorder,
      left: noneBorder,
      right: noneBorder,
      insideHorizontal: noneBorder,
      insideVertical: noneBorder,
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 68, type: WidthType.PERCENTAGE },
            margins: {
              top: isHeader ? 0 : 80,
              bottom: isHeader ? 80 : 0,
              left: 0,
              right: 80,
            },
            children: [
              new Paragraph({
                alignment: AlignmentType.LEFT,
                children: [
                  new TextRun({
                    text: leftText,
                    size: 18,
                    color: COLOR_MUTED,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 32, type: WidthType.PERCENTAGE },
            margins: {
              top: isHeader ? 0 : 80,
              bottom: isHeader ? 80 : 0,
              left: 80,
              right: 0,
            },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: rightRuns,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function createStudentInfoTable(worksheet: GeneratedWorksheet): Table {
  const cellBorder = {
    style: BorderStyle.SINGLE,
    size: 6,
    color: COLOR_BORDER,
  };

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: cellBorder,
      bottom: cellBorder,
      left: cellBorder,
      right: cellBorder,
      insideHorizontal: cellBorder,
      insideVertical: cellBorder,
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 65, type: WidthType.PERCENTAGE },
            shading: { fill: COLOR_SURFACE, type: ShadingType.CLEAR, color: 'auto' },
            margins: {
              top: 120,
              bottom: 120,
              left: 160,
              right: 160,
            },
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'Nome: ',
                    bold: true,
                    size: 21,
                    color: COLOR_INK,
                  }),
                  new TextRun({
                    text: '________________________________________',
                    size: 21,
                    color: COLOR_MUTED,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 35, type: WidthType.PERCENTAGE },
            shading: { fill: COLOR_SURFACE, type: ShadingType.CLEAR, color: 'auto' },
            margins: {
              top: 120,
              bottom: 120,
              left: 160,
              right: 160,
            },
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'Data: ',
                    bold: true,
                    size: 21,
                    color: COLOR_INK,
                  }),
                  new TextRun({
                    text: '____ / ____ / ________',
                    size: 21,
                    color: COLOR_MUTED,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      new TableRow({
        children: [
          new TableCell({
            width: { size: 65, type: WidthType.PERCENTAGE },
            margins: {
              top: 90,
              bottom: 90,
              left: 160,
              right: 160,
            },
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'Nível de dificuldade: ',
                    bold: true,
                    size: 20,
                    color: COLOR_INK,
                  }),
                  new TextRun({
                    text: worksheet.difficultyLabel,
                    size: 20,
                    color: COLOR_PRIMARY,
                    bold: true,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 35, type: WidthType.PERCENTAGE },
            margins: {
              top: 90,
              bottom: 90,
              left: 160,
              right: 160,
            },
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'Total: ',
                    bold: true,
                    size: 20,
                    color: COLOR_INK,
                  }),
                  new TextRun({
                    text: `${worksheet.questionCount} questões`,
                    size: 20,
                    color: COLOR_TEXT,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export function buildWorksheetDocument(worksheet: GeneratedWorksheet): Document {
  const children: Array<Paragraph | Table> = [];

  // Title Block
  children.push(
    new Paragraph({
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: 'LABORATÓRIO DE CIBERSEGURANÇA ESCOLAR',
          bold: true,
          size: 18,
          color: COLOR_PRIMARY,
        }),
      ],
    }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: 'Estação 4 — A Fortaleza Digital',
          bold: true,
          size: 34,
          color: COLOR_INK,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: `Ficha de Exercícios · Desafio da Fortaleza (Nível ${worksheet.difficultyLabel})`,
          bold: true,
          size: 22,
          color: COLOR_MUTED,
        }),
      ],
    }),
    createStudentInfoTable(worksheet),
    new Paragraph({
      spacing: { before: 180, after: 240 },
      shading: { fill: COLOR_ACCENT_SURFACE, type: ShadingType.CLEAR, color: 'auto' },
      border: {
        left: { style: BorderStyle.SINGLE, size: 12, color: COLOR_PRIMARY },
      },
      indent: { left: convertMillimetersToTwip(2), right: convertMillimetersToTwip(2) },
      children: [
        new TextRun({
          text: 'Instruções: ',
          bold: true,
          size: 20,
          color: COLOR_INK,
        }),
        new TextRun({
          text: 'Lê atentamente cada questão, assinala a opção que consideras mais segura (☐) e utiliza o espaço indicado abaixo de cada pergunta para registares a tua resposta ou uma breve justificação.',
          italics: true,
          size: 20,
          color: COLOR_TEXT,
        }),
      ],
    }),
  );

  // Numbered Questions
  for (const item of worksheet.items) {
    const q = item.question;
    const metaParts = [
      getWorksheetFormatLabel(q.format),
      `Tema: ${q.topic}`,
    ];
    if (worksheet.difficulty === 'misto') {
      metaParts.push(`Nível: ${getWorksheetDifficultyLabel(q.difficulty)}`);
    }

    children.push(
      new Paragraph({
        keepNext: true,
        keepLines: true,
        spacing: { before: 140, after: 40 },
        children: [
          new TextRun({
            text: `${item.number}. `,
            bold: true,
            size: 22,
            color: COLOR_PRIMARY,
          }),
          new TextRun({
            text: q.prompt,
            bold: true,
            size: 22,
            color: COLOR_INK,
          }),
        ],
      }),
      new Paragraph({
        keepNext: true,
        spacing: { after: 80 },
        indent: { left: convertMillimetersToTwip(5) },
        children: [
          new TextRun({
            text: metaParts.join(' · '),
            size: 18,
            color: COLOR_MUTED,
          }),
        ],
      }),
    );

    q.options.forEach((option, optIdx) => {
      children.push(
        new Paragraph({
          keepNext: true,
          keepLines: true,
          spacing: { after: 55 },
          indent: { left: convertMillimetersToTwip(6) },
          children: [
            new TextRun({
              text: `☐  ${getOptionLetter(optIdx)}) `,
              bold: true,
              size: 21,
              color: COLOR_INK,
            }),
            new TextRun({
              text: option,
              size: 21,
              color: COLOR_TEXT,
            }),
          ],
        }),
      );
    });

    // Adequate answer space per question
    children.push(
      new Paragraph({
        keepNext: true,
        keepLines: true,
        spacing: { before: 80, after: 70 },
        indent: { left: convertMillimetersToTwip(6) },
        children: [
          new TextRun({
            text: 'Resposta: _______________    Nota / Justificação: __________________________________________',
            size: 20,
            color: COLOR_MUTED,
          }),
        ],
      }),
      new Paragraph({
        keepLines: true,
        spacing: { after: 200 },
        indent: { left: convertMillimetersToTwip(6) },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' },
        },
        children: [
          new TextRun({
            text: '_____________________________________________________________________________________________',
            size: 20,
            color: '94A3B8',
          }),
        ],
      }),
    );
  }

  // Optional Solutions & Justifications on a separate page
  if (worksheet.includeSolutions) {
    children.push(
      new Paragraph({
        pageBreakBefore: true,
        heading: HeadingLevel.HEADING_1,
        keepNext: true,
        spacing: { after: 60 },
        children: [
          new TextRun({
            text: 'Soluções e Justificações',
            bold: true,
            size: 30,
            color: COLOR_PRIMARY,
          }),
        ],
      }),
      new Paragraph({
        keepNext: true,
        spacing: { after: 220 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 6, color: COLOR_BORDER },
        },
        children: [
          new TextRun({
            text: `Laboratório de Cibersegurança Escolar · Estação 4 — A Fortaleza Digital · Nível ${worksheet.difficultyLabel} (${worksheet.questionCount} questões)`,
            size: 20,
            color: COLOR_MUTED,
          }),
        ],
      }),
    );

    for (const item of worksheet.items) {
      const q = item.question;
      const correctLetter = getOptionLetter(q.correctIndex);
      const correctOptionText = q.options[q.correctIndex] ?? '';

      children.push(
        new Paragraph({
          keepNext: true,
          keepLines: true,
          spacing: { before: 120, after: 40 },
          children: [
            new TextRun({
              text: `Questão ${item.number}: `,
              bold: true,
              size: 21,
              color: COLOR_PRIMARY,
            }),
            new TextRun({
              text: `${correctLetter}) ${correctOptionText}`,
              bold: true,
              size: 21,
              color: COLOR_INK,
            }),
          ],
        }),
        new Paragraph({
          keepNext: true,
          keepLines: true,
          spacing: { after: 40 },
          indent: { left: convertMillimetersToTwip(5) },
          children: [
            new TextRun({
              text: 'Justificação: ',
              bold: true,
              size: 20,
              color: COLOR_TEXT,
            }),
            new TextRun({
              text: q.explanation,
              size: 20,
              color: COLOR_TEXT,
            }),
          ],
        }),
        new Paragraph({
          keepLines: true,
          spacing: { after: 160 },
          indent: { left: convertMillimetersToTwip(5) },
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' },
          },
          children: [
            new TextRun({
              text: 'Boa prática: ',
              bold: true,
              size: 19,
              color: COLOR_SUCCESS,
            }),
            new TextRun({
              text: q.bestPractice,
              italics: true,
              size: 19,
              color: COLOR_MUTED,
            }),
          ],
        }),
      );
    }
  }

  return new Document({
    title: 'Ficha de Exercícios — Estação 4 — A Fortaleza Digital',
    subject: 'Laboratório de Cibersegurança Escolar',
    creator: 'Laboratório de Cibersegurança Escolar',
    description:
      'Ficha de exercícios educativa da Estação 4 — A Fortaleza Digital do Laboratório de Cibersegurança Escolar.',
    styles: {
      default: {
        document: {
          run: {
            font: 'Calibri',
            size: 22,
            color: COLOR_TEXT,
          },
          paragraph: {
            spacing: { line: 276 },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: convertMillimetersToTwip(210),
              height: convertMillimetersToTwip(297),
            },
            margin: {
              top: convertMillimetersToTwip(20),
              right: convertMillimetersToTwip(20),
              bottom: convertMillimetersToTwip(20),
              left: convertMillimetersToTwip(20),
              header: convertMillimetersToTwip(10),
              footer: convertMillimetersToTwip(10),
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              createHeaderFooterTable(
                'Laboratório de Cibersegurança Escolar · Estação 4 — A Fortaleza Digital',
                [
                  new TextRun({
                    text: `Nível: ${worksheet.difficultyLabel}`,
                    bold: true,
                    size: 18,
                    color: COLOR_PRIMARY,
                  }),
                ],
                true,
              ),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              createHeaderFooterTable(
                'Material educativo · Protege as tuas contas. Protege a tua identidade.',
                [
                  new TextRun({
                    text: 'Página ',
                    size: 18,
                    color: COLOR_MUTED,
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    size: 18,
                    color: COLOR_MUTED,
                  }),
                  new TextRun({
                    text: ' de ',
                    size: 18,
                    color: COLOR_MUTED,
                  }),
                  new TextRun({
                    children: [PageNumber.TOTAL_PAGES],
                    size: 18,
                    color: COLOR_MUTED,
                  }),
                ],
                false,
              ),
            ],
          }),
        },
        children,
      },
    ],
  });
}

export async function generateWorksheetDocxBlob(worksheet: GeneratedWorksheet): Promise<Blob> {
  const doc = buildWorksheetDocument(worksheet);
  return await Packer.toBlob(doc);
}
