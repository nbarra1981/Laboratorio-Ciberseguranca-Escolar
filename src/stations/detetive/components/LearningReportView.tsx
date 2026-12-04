import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Compass,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { getModeOption, getProfileOption, PEDAGOGICAL_MOTTO } from '../logic/detetiveLogic';
import type { LearningReport } from '../logic/detetiveTypes';

interface LearningReportViewProps {
  report: LearningReport;
  isGenerating: boolean;
  onStartNewSession: () => void;
  onBackToHub: () => void;
}

export function LearningReportView({
  report,
  isGenerating,
  onStartNewSession,
  onBackToHub,
}: LearningReportViewProps) {
  const profileInfo = getProfileOption(report.perfil);
  const modeInfo = getModeOption(report.modo);

  if (isGenerating) {
    return (
      <section
        aria-label="A gerar relatório final de aprendizagem"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-4 shadow-xs"
      >
        <div className="w-12 h-12 mx-auto rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-sky-700 dark:text-sky-400 animate-pulse" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-slate-50">
          A preparar o teu relatório final de aprendizagem
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
          O Detetive Digital está a sintetizar os riscos identificados, as descobertas autónomas e as recomendações pedagógicas desta sessão, sem atribuição de classificação numérica.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="relatorio-final-titulo"
      data-testid="detetive-report-view"
      className="space-y-6"
    >
      {/* Header card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-sky-800 dark:text-sky-400">
              Relatório Final de Aprendizagem · Finalidade exclusivamente pedagógica
            </p>
            <h2
              id="relatorio-final-titulo"
              className="text-2xl font-display font-bold text-slate-900 dark:text-slate-50"
            >
              Síntese da Investigação Digital
            </h2>
          </div>
          <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
            Perfil: <strong className="text-slate-900 dark:text-slate-50">{profileInfo.label}</strong> · Modo:{' '}
            <strong className="text-slate-900 dark:text-slate-50">{modeInfo.label}</strong>
          </div>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
          {report.sintesePedagogica}
        </p>

        <p className="text-xs text-slate-500 dark:text-slate-400 italic">
          «{PEDAGOGICAL_MOTTO}» — Avaliação formativa sem nota numérica. As gravações e transcrições temporárias desta sessão foram encerradas.
        </p>
      </div>

      {/* Situation + Risks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-50">
            <Compass className="w-5 h-5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <h3 className="text-base font-display font-bold">
              Situação de cibersegurança analisada
            </h3>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {report.situacaoAnalisada}
          </p>
        </article>

        <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-50">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <h3 className="text-base font-display font-bold">
              Riscos e ameaças identificados
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
            {report.riscosEAmeacas.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      {/* Autonomous vs Tutor-Assisted Distinction */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <article className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 rounded-2xl p-4 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-200">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <h3 className="text-base font-display font-bold">
              Conhecimentos descobertos autonomamente
            </h3>
          </div>
          <p className="text-xs text-emerald-900 dark:text-emerald-300">
            Aspetos que identificaste e fundamentaste por iniciativa própria durante a investigação:
          </p>
          <ul className="space-y-2 text-sm text-emerald-950 dark:text-emerald-100 list-disc pl-5">
            {report.conhecimentosAutonomos.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/70 rounded-2xl p-4 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-sky-950 dark:text-sky-200">
            <Lightbulb className="w-5 h-5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <h3 className="text-base font-display font-bold">
              Conhecimentos adquiridos com apoio do tutor
            </h3>
          </div>
          <p className="text-xs text-sky-900 dark:text-sky-300">
            Conceitos construídos em conjunto após perguntas e pistas orientadoras do Detetive Digital:
          </p>
          <ul className="space-y-2 text-sm text-sky-950 dark:text-sky-100 list-disc pl-5">
            {report.conhecimentosComApoio.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      {/* Good Practices, Aspects to Review, Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-50">
            <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <h3 className="text-base font-display font-bold">
              Boas práticas identificadas
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
            {report.boasPraticasIdentificadas.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-50">
            <Target className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <h3 className="text-base font-display font-bold">
              Aspetos a rever
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
            {report.aspetosARever.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-50">
            <Sparkles className="w-5 h-5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <h3 className="text-base font-display font-bold">
              Recomendações de melhoria
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
            {report.recomendacoesMelhoria.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 w-full sm:w-auto hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Regressar ao Painel Principal</span>
        </button>

        <button
          type="button"
          onClick={onStartNewSession}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold w-full sm:w-auto hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Nova investigação</span>
        </button>
      </div>
    </section>
  );
}
