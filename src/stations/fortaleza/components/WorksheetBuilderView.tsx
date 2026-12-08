import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckSquare,
  Download,
  FileText,
  Printer,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { CHALLENGE_QUESTION_BANK } from '../data/fortalezaData';
import type {
  GeneratedWorksheet,
  WorksheetConfig,
  WorksheetDifficulty,
  WorksheetQuestionCountOption,
} from '../logic/fortalezaTypes';
import { generateWorksheetDocxBlob } from '../logic/worksheetDocx';
import {
  buildWorksheetFilename,
  buildWorksheetPdfFilename,
  clampQuestionCountToBank,
  generateExerciseWorksheet,
  getMaxAvailableCount,
  getOptionLetter,
  getSelectableQuestionCounts,
  getWorksheetDifficultyLabel,
  getWorksheetFormatLabel,
} from '../logic/worksheetLogic';
import { generateWorksheetPdfBlob } from '../logic/worksheetPdf';
import { WorksheetPrintTemplate } from './WorksheetPrintTemplate';

interface WorksheetBuilderViewProps {
  onBackToChallenge: () => void;
}

const WORKSHEET_DIFFICULTY_OPTIONS: readonly {
  id: WorksheetDifficulty;
  title: string;
  description: string;
}[] = [
  {
    id: 'iniciado',
    title: 'Iniciado',
    description: 'Conceitos essenciais de palavras-passe e cuidados básicos.',
  },
  {
    id: 'intermedio',
    title: 'Intermédio',
    description: 'Autenticação multifator, gestores e prevenção no dia a dia.',
  },
  {
    id: 'avancado',
    title: 'Avançado',
    description: 'Cenários exigentes, passkeys, engenharia social e resposta.',
  },
  {
    id: 'misto',
    title: 'Misto',
    description: 'Combina questões dos três níveis para fichas até 60 questões.',
  },
];

export function WorksheetBuilderView({ onBackToChallenge }: WorksheetBuilderViewProps) {
  const [config, setConfig] = useState<WorksheetConfig>({
    difficulty: 'iniciado',
    questionCount: 10,
    includeSolutions: true,
  });
  const [worksheet, setWorksheet] = useState<GeneratedWorksheet | null>(null);
  const [isExportingDocx, setIsExportingDocx] = useState<boolean>(false);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const maxAvailable = getMaxAvailableCount(CHALLENGE_QUESTION_BANK, config.difficulty);
  const countOptions = getSelectableQuestionCounts(CHALLENGE_QUESTION_BANK, config.difficulty);
  const hasLimitedCount = countOptions.some((opt) => !opt.available);

  useEffect(() => {
    if (worksheet) {
      document.body.classList.add('worksheet-print-mode');
    } else {
      document.body.classList.remove('worksheet-print-mode');
    }
    return () => {
      document.body.classList.remove('worksheet-print-mode');
    };
  }, [worksheet]);

  const handleDifficultyChange = (nextDifficulty: WorksheetDifficulty) => {
    setConfig((prev) => ({
      ...prev,
      difficulty: nextDifficulty,
      questionCount: clampQuestionCountToBank(
        prev.questionCount,
        CHALLENGE_QUESTION_BANK,
        nextDifficulty,
      ),
    }));
  };

  const handleCountChange = (nextCount: WorksheetQuestionCountOption) => {
    setConfig((prev) => ({
      ...prev,
      questionCount: clampQuestionCountToBank(
        nextCount,
        CHALLENGE_QUESTION_BANK,
        prev.difficulty,
      ),
    }));
  };

  const handleGenerateWorksheet = () => {
    setExportError(null);
    setExportNotice(null);
    const isFirstGeneration = worksheet === null;
    const nextWorksheet = generateExerciseWorksheet(CHALLENGE_QUESTION_BANK, config);
    setWorksheet(nextWorksheet);
    if (isFirstGeneration) {
      window.requestAnimationFrame(() => {
        previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const triggerBlobDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadDocx = async () => {
    if (!worksheet || isExportingDocx) return;
    setIsExportingDocx(true);
    setExportError(null);
    setExportNotice(null);
    try {
      const blob = await generateWorksheetDocxBlob(worksheet);
      triggerBlobDownload(blob, buildWorksheetFilename(worksheet));
    } catch {
      setExportError(
        'Não foi possível gerar o documento Word (.docx). Tenta novamente ou descarrega a versão em PDF.',
      );
    } finally {
      setIsExportingDocx(false);
    }
  };

  const handleDownloadPdf = async (fallbackNotice?: string) => {
    if (!worksheet || isExportingPdf) return;
    setIsExportingPdf(true);
    setExportError(null);
    setExportNotice(null);
    try {
      const blob = await generateWorksheetPdfBlob(worksheet);
      triggerBlobDownload(blob, buildWorksheetPdfFilename(worksheet));
      if (fallbackNotice) {
        setExportNotice(fallbackNotice);
      }
    } catch {
      setExportError(
        'Não foi possível gerar o documento PDF (.pdf). Tenta novamente ou utiliza a exportação em Word (.docx).',
      );
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handlePrint = () => {
    if (!worksheet) return;
    setExportError(null);
    setExportNotice(null);

    let printDialogOpened = false;
    const handleBeforePrint = () => {
      printDialogOpened = true;
    };

    window.addEventListener('beforeprint', handleBeforePrint, { once: true });
    try {
      window.print();
    } catch {
      printDialogOpened = false;
    } finally {
      window.removeEventListener('beforeprint', handleBeforePrint);
    }

    if (!printDialogOpened) {
      void handleDownloadPdf(
        'A janela de impressão do navegador foi bloqueada neste ambiente embebido; o ficheiro PDF A4 foi gerado e descarregado diretamente.',
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Configuration Card (hidden on print) */}
      <section
        data-no-print="true"
        aria-labelledby="ficha-config-heading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-8 space-y-6 shadow-xs"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-sky-800 dark:text-sky-400">
              A Fortaleza Digital · Desafio da Fortaleza
            </p>
            <h2
              id="ficha-config-heading"
              className="text-2xl font-display font-bold text-slate-900 dark:text-slate-50"
            >
              Ficha de Exercícios
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Configura uma ficha personalizada com questões selecionadas aleatoriamente do banco local, sem repetições. Podes pré-visualizar o documento, imprimir ou guardar em PDF e descarregar um ficheiro Word (.docx) editável.
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToChallenge}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 w-full sm:w-auto shrink-0 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar ao Desafio</span>
          </button>
        </div>

        {/* Step 1: Difficulty */}
        <fieldset className="space-y-3">
          <legend className="text-sm font-display font-bold text-slate-900 dark:text-slate-100">
            1. Nível de dificuldade
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {WORKSHEET_DIFFICULTY_OPTIONS.map((opt) => {
              const isSelected = config.difficulty === opt.id;
              const availableForOpt = getMaxAvailableCount(CHALLENGE_QUESTION_BANK, opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleDifficultyChange(opt.id)}
                  aria-pressed={isSelected}
                  className={`text-left min-h-[44px] rounded-xl border p-4 flex flex-col justify-between gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isSelected
                      ? 'border-sky-700 dark:border-sky-500 bg-sky-50 dark:bg-sky-950/50'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:bg-sky-50/50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="space-y-1">
                    <span className="block text-base font-display font-bold text-slate-900 dark:text-slate-50">
                      {opt.title}
                    </span>
                    <span className="block text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {opt.description}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-sky-800 dark:text-sky-300">
                    {availableForOpt} questões disponíveis
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 2: Question Count */}
        <fieldset className="space-y-3">
          <legend className="text-sm font-display font-bold text-slate-900 dark:text-slate-100">
            2. Número de questões
          </legend>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {countOptions.map(({ count, available }) => {
              const isSelected = config.questionCount === count;
              return (
                <button
                  key={count}
                  type="button"
                  disabled={!available}
                  aria-pressed={isSelected}
                  aria-label={`${count} questões${available ? '' : ' (indisponível para este nível)'}`}
                  onClick={() => handleCountChange(count)}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-sm font-mono font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    !available
                      ? 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                      : isSelected
                        ? 'border-sky-700 dark:border-sky-500 bg-sky-700 dark:bg-sky-600 text-white shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-100 hover:bg-sky-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {count}
                </button>
              );
            })}
          </div>
          {hasLimitedCount && (() => {
            const availableCounts = countOptions.filter((opt) => opt.available).map((opt) => opt.count);
            const unavailableCounts = countOptions
              .filter((opt) => !opt.available)
              .map((opt) => opt.count);
            const maxScaleCount = availableCounts[availableCounts.length - 1] ?? maxAvailable;
            const unavailableLabel =
              unavailableCounts.length > 1
                ? `${unavailableCounts.slice(0, -1).join(', ')} ou ${unavailableCounts[unavailableCounts.length - 1]}`
                : String(unavailableCounts[0] ?? '');

            return (
              <p className="text-xs text-slate-600 dark:text-slate-400">
                O nível{' '}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  {getWorksheetDifficultyLabel(config.difficulty)}
                </strong>{' '}
                dispõe de {maxAvailable} questões no banco local (máximo de {maxScaleCount} questões nesta escala). Para gerar fichas com {unavailableLabel} questões, seleciona o nível{' '}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">Misto</strong>.
              </p>
            );
          })()}
        </fieldset>

        {/* Step 3: Solutions Toggle */}
        <div className="space-y-2">
          <span className="block text-sm font-display font-bold text-slate-900 dark:text-slate-100">
            3. Opções de correção
          </span>
          <label className="inline-flex items-center gap-3 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <input
              type="checkbox"
              checked={config.includeSolutions}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  includeSolutions: e.target.checked,
                }))
              }
              className="w-4 h-4 rounded-sm border-slate-300 text-sky-700 focus:ring-sky-600 shrink-0"
            />
            <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
              Incluir soluções e respetivas justificações (em páginas separadas)
            </span>
          </label>
        </div>

        {/* Generate Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Nenhuma resposta ou dado é guardado
          </p>
          <button
            type="button"
            onClick={handleGenerateWorksheet}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold w-full sm:w-auto hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Gerar ficha de exercícios</span>
          </button>
        </div>
      </section>

      {/* Preview & Export Section */}
      {worksheet && (
        <div ref={previewRef} className="space-y-4 scroll-mt-20">
          {/* Action Toolbar (hidden on print) */}
          <div
            data-no-print="true"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-xs"
          >
            <div className="space-y-0.5">
              <p className="text-sm font-display font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" aria-hidden="true" />
                <span>Pré-visualização pronta</span>
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Nível {worksheet.difficultyLabel} · {worksheet.questionCount} questões{' '}
                {worksheet.includeSolutions ? '· Inclui soluções em página separada' : '· Sem soluções'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                onClick={handleGenerateWorksheet}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Gerar nova ficha</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadDocx}
                disabled={isExportingDocx}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-xs sm:text-sm font-semibold hover:bg-sky-800 dark:hover:bg-sky-500 disabled:opacity-60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{isExportingDocx ? 'A gerar Word (.docx)...' : 'Descarregar Word (.docx)'}</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                disabled={isExportingPdf}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs sm:text-sm font-semibold hover:bg-slate-800 dark:hover:bg-white disabled:opacity-60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{isExportingPdf ? 'A gerar PDF (.pdf)...' : 'Imprimir / Guardar em PDF'}</span>
              </button>
            </div>
          </div>

          {exportNotice && (
            <div
              data-no-print="true"
              role="status"
              className="rounded-xl border border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 px-4 py-3 text-xs sm:text-sm text-sky-900 dark:text-sky-200"
            >
              {exportNotice}
            </div>
          )}

          {exportError && (
            <div
              data-no-print="true"
              role="alert"
              className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 text-xs sm:text-sm text-rose-900 dark:text-rose-200"
            >
              {exportError}
            </div>
          )}

          {/* Printable & Word-synchronized Paper Sheet Preview (screen only; print uses dedicated A4 template) */}
          <article
            data-worksheet-sheet="true"
            data-no-print="true"
            aria-label="Pré-visualização da Ficha de Exercícios"
            className="bg-white text-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 sm:p-10 shadow-sm max-w-4xl mx-auto space-y-6"
          >
            {/* Worksheet Document Header */}
            <div className="space-y-4 border-b-2 border-slate-200 pb-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-800">
                    Laboratório de Cibersegurança Escolar
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-950">
                    Estação 4 — A Fortaleza Digital
                  </h3>
                  <p className="text-sm font-semibold text-slate-600">
                    Ficha de Exercícios · Desafio da Fortaleza
                  </p>
                </div>

                <div className="rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-900 shrink-0 self-start">
                  Nível: {worksheet.difficultyLabel} · {worksheet.questionCount} questões
                </div>
              </div>

              {/* Student Name & Date Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-sm">
                <div className="sm:col-span-8 flex items-end gap-2">
                  <span className="font-bold text-slate-900 shrink-0">Nome:</span>
                  <span className="flex-1 border-b border-slate-400 min-h-[1.25rem]" aria-hidden="true" />
                </div>
                <div className="sm:col-span-4 flex items-end gap-2">
                  <span className="font-bold text-slate-900 shrink-0">Data:</span>
                  <span className="flex-1 border-b border-slate-400 text-center text-xs text-slate-500 pb-0.5">
                    ____ / ____ / ________
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 bg-sky-50/70 border-l-4 border-sky-700 px-3.5 py-2.5 rounded-r-lg">
                <strong className="font-semibold text-slate-900">Instruções:</strong> Lê atentamente cada questão, assinala a opção que consideras mais segura (☐) e utiliza o espaço abaixo de cada pergunta para registares a tua resposta ou uma breve justificação.
              </p>
            </div>

            {/* Questions List */}
            <ol className="space-y-6 list-none p-0 m-0">
              {worksheet.items.map((item) => {
                const q = item.question;
                return (
                  <li
                    key={q.id}
                    className="worksheet-question-block pb-5 border-b border-slate-200 last:border-b-0 space-y-3"
                  >
                    <div className="space-y-1">
                      <p className="text-sm sm:text-base font-bold text-slate-950 leading-snug">
                        <span className="text-sky-800 mr-1.5">{item.number}.</span>
                        {q.prompt}
                      </p>
                      <p className="text-xs text-slate-600 pl-0 sm:pl-5">
                        {getWorksheetFormatLabel(q.format)} · Tema: {q.topic}
                        {worksheet.difficulty === 'misto' &&
                          ` · Nível: ${getWorksheetDifficultyLabel(q.difficulty)}`}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pl-1 sm:pl-5 list-none m-0">
                      {q.options.map((option, optIdx) => (
                        <li
                          key={`${q.id}-opt-${optIdx}`}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed"
                        >
                          <span
                            className="inline-block w-4 h-4 mt-0.5 border border-slate-500 rounded-[2px] shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold text-slate-950 mr-1">
                              {getOptionLetter(optIdx)})
                            </strong>
                            {option}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Adequate space for student answer */}
                    <div className="sm:ml-5 rounded-lg border border-dashed border-slate-300 bg-slate-50/60 px-3.5 py-2.5 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
                        <span className="inline-flex items-end gap-1.5">
                          <span className="font-semibold text-slate-800">Resposta:</span>
                          <span className="inline-block w-24 border-b border-slate-400" aria-hidden="true" />
                        </span>
                        <span className="font-semibold text-slate-800">
                          Nota / Justificação:
                        </span>
                      </div>
                      <div className="h-4 border-b border-slate-300" aria-hidden="true" />
                      <div className="h-4 border-b border-slate-300" aria-hidden="true" />
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Separate Page: Solutions & Justifications */}
            {worksheet.includeSolutions && (
              <section
                aria-label="Soluções e Justificações"
                className="worksheet-page-break pt-8 mt-8 border-t-2 border-dashed border-slate-300 space-y-5"
              >
                <div
                  data-no-print="true"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-mono font-semibold"
                >
                  <CheckSquare className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                  <span>Página separada na impressão e no ficheiro Word (.docx)</span>
                </div>

                <div className="space-y-1 border-b-2 border-slate-200 pb-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-800">
                    Laboratório de Cibersegurança Escolar · Estação 4 — A Fortaleza Digital
                  </p>
                  <h4 className="text-xl sm:text-2xl font-display font-bold text-slate-950">
                    Soluções e Justificações
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Nível: {worksheet.difficultyLabel} · {worksheet.questionCount} questões
                  </p>
                </div>

                <ol className="space-y-4 list-none p-0 m-0">
                  {worksheet.items.map((item) => {
                    const q = item.question;
                    const correctLetter = getOptionLetter(q.correctIndex);
                    const correctText = q.options[q.correctIndex] ?? '';
                    return (
                      <li
                        key={`sol-${q.id}`}
                        className="worksheet-question-block pb-3.5 border-b border-slate-200 last:border-b-0 space-y-1.5 text-xs sm:text-sm"
                      >
                        <p className="font-bold text-slate-950">
                          <span className="text-sky-800 mr-1.5">Questão {item.number}:</span>
                          {correctLetter}) {correctText}
                        </p>
                        <p className="text-slate-800 leading-relaxed">
                          <strong className="font-semibold text-slate-900">Justificação:</strong>{' '}
                          {q.explanation}
                        </p>
                        <p className="text-teal-900 leading-relaxed">
                          <strong className="font-semibold">Boa prática:</strong>{' '}
                          {q.bestPractice}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}
          </article>

          {/* Dedicated A4 Print / PDF template (hidden on screen, active in @media print) */}
          <WorksheetPrintTemplate worksheet={worksheet} />
        </div>
      )}
    </div>
  );
}
