import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  FileText,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { CHALLENGE_QUESTION_BANK } from '../data/fortalezaData';
import { computeChallengeSummary, selectChallengeQuestions } from '../logic/fortalezaLogic';
import type {
  ChallengeDifficulty,
  ChallengeFormat,
  ChallengeQuestion,
} from '../logic/fortalezaTypes';
import { WorksheetBuilderView } from './WorksheetBuilderView';

interface FortressChallengeActivityProps {
  onReturnToStationHome: () => void;
}

type ChallengePhase = 'setup' | 'playing' | 'summary' | 'worksheet';

const DIFFICULTY_OPTIONS: readonly {
  id: ChallengeDifficulty;
  title: string;
  description: string;
  target: string;
}[] = [
  {
    id: 'iniciado',
    title: 'Iniciado',
    description:
      'Fundamentos práticos: comprimento de frases-passe, partilha de credenciais, pedidos inesperados e cuidados em equipamentos partilhados.',
    target: 'Ideal para começar sem conhecimentos prévios',
  },
  {
    id: 'intermedio',
    title: 'Intermédio',
    description:
      'Comparação de métodos MFA, proteção do correio eletrónico principal, gestores de palavras-passe e prevenção de credential stuffing.',
    target: 'Para consolidar hábitos do quotidiano escolar',
  },
  {
    id: 'avancado',
    title: 'Avançado',
    description:
      'Cenários exigentes: phishing intermediário, passkeys, engenharia social em chamadas, cópias de cofre e resposta a incidentes.',
    target: 'Para aprofundar pensamento crítico e decisão',
  },
];

function getFormatLabel(format: ChallengeFormat): string {
  switch (format) {
    case 'escolha_multipla':
      return 'Escolha múltipla';
    case 'verdadeiro_falso':
      return 'Verdadeiro ou falso';
    case 'decisao':
      return 'Decisão prática';
  }
}

function getDifficultyLabel(diff: ChallengeDifficulty): string {
  switch (diff) {
    case 'iniciado':
      return 'Iniciado';
    case 'intermedio':
      return 'Intermédio';
    case 'avancado':
      return 'Avançado';
  }
}

export function FortressChallengeActivity({
  onReturnToStationHome,
}: FortressChallengeActivityProps) {
  const [phase, setPhase] = useState<ChallengePhase>('setup');
  const [difficulty, setDifficulty] = useState<ChallengeDifficulty>('iniciado');
  const [questions, setQuestions] = useState<ChallengeQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const startChallenge = (chosenDifficulty: ChallengeDifficulty = difficulty) => {
    const picked = selectChallengeQuestions(
      CHALLENGE_QUESTION_BANK,
      chosenDifficulty,
      10,
    );
    setDifficulty(chosenDifficulty);
    setQuestions(picked);
    setCurrentIndex(0);
    setAnswers({});
    setPhase('playing');
  };

  const currentQuestion = questions[currentIndex];
  const selectedAnswerIndex = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isAnswered = typeof selectedAnswerIndex === 'number';
  const isCorrectAnswer =
    currentQuestion && isAnswered && selectedAnswerIndex === currentQuestion.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || isAnswered) return;
    setAnswers((prev) => {
      if (typeof prev[currentQuestion.id] === 'number') {
        return prev;
      }
      return {
        ...prev,
        [currentQuestion.id]: optionIndex,
      };
    });
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setPhase('summary');
    }
  };

  if (phase === 'worksheet') {
    return <WorksheetBuilderView onBackToChallenge={() => setPhase('setup')} />;
  }

  if (phase === 'setup') {
    return (
      <div className="space-y-6">
        <section
          aria-labelledby="desafio-setup-heading"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-8 space-y-6 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2
                id="desafio-setup-heading"
                className="text-2xl font-display font-bold text-slate-900 dark:text-slate-50"
              >
                Desafio da Fortaleza
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Põe à prova o que aprendeste em 10 questões aleatórias do banco local, sem temporizador nem pressão. Recebes explicação imediata e a respetiva boa prática após cada resposta.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPhase('worksheet')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-sky-700 dark:border-sky-500 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200 text-sm font-semibold w-full sm:w-auto shrink-0 hover:bg-sky-100 dark:hover:bg-sky-900/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Ficha de Exercícios</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DIFFICULTY_OPTIONS.map((opt) => {
              const isSelected = difficulty === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDifficulty(opt.id)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-2xl border p-5 flex flex-col justify-between space-y-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isSelected
                      ? 'border-sky-700 dark:border-sky-500 bg-sky-50 dark:bg-sky-950/50'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:bg-sky-50/50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-semibold text-sky-800 dark:text-sky-300">
                      Nível de dificuldade
                    </span>
                    <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-50">
                      {opt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {opt.description}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                    {opt.target}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              10 questões únicas selecionadas aleatoriamente · Sem registo de notas
            </p>
            <button
              type="button"
              onClick={() => startChallenge(difficulty)}
              aria-label={`Iniciar desafio no nível ${getDifficultyLabel(difficulty)}`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold w-full sm:w-auto hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Iniciar desafio</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (phase === 'summary') {
    const summary = computeChallengeSummary(difficulty, questions, answers);
    return (
      <section
        aria-labelledby="desafio-resumo-heading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-8 space-y-6 shadow-xs"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-sky-800 dark:text-sky-400">
              Nível {getDifficultyLabel(summary.difficulty)} · Resumo formativo
            </p>
            <h2
              id="desafio-resumo-heading"
              className="text-2xl font-display font-bold text-slate-900 dark:text-slate-50"
            >
              Desafio concluído
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Este resumo serve apenas para identificar os pontos já consolidados e os temas que vale a pena reforçar.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-right">
            <p className="text-xs text-slate-500 dark:text-slate-400">Respostas certas</p>
            <p className="text-xl font-display font-bold text-slate-900 dark:text-slate-50 tabular-nums">
              {summary.totalCorrect} em {summary.totalAnswered}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/35 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300">
              <Award className="w-5 h-5" aria-hidden="true" />
              <h3 className="text-base font-display font-bold">Pontos fortes demonstrados</h3>
            </div>
            {summary.demonstratedTopics.length > 0 ? (
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 list-disc pl-4">
                {summary.demonstratedTopics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                Cada tentativa ajuda a identificar novos hábitos de proteção. Revê as recomendações abaixo e volta a tentar.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/35 p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300">
              <Compass className="w-5 h-5" aria-hidden="true" />
              <h3 className="text-base font-display font-bold">Áreas a rever</h3>
            </div>
            {summary.topicsToReview.length > 0 ? (
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 list-disc pl-4">
                {summary.topicsToReview.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300">
                Excelente consistência: acertaste todas as áreas avaliadas neste desafio.
              </p>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-50">
            <ShieldCheck className="w-5 h-5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <h3 className="text-base font-display font-bold">Recomendações práticas</h3>
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 list-disc pl-4">
            {summary.recommendations.map((rec) => (
              <li key={rec}>{rec}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onReturnToStationHome}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 w-full sm:w-auto hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Regressar à Fortaleza Digital</span>
          </button>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-slate-100 w-full sm:w-auto hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <span>Mudar dificuldade</span>
            </button>

            <button
              type="button"
              onClick={() => startChallenge(difficulty)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold w-full sm:w-auto hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Repetir desafio</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Playing phase
  if (!currentQuestion) {
    return null;
  }

  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <section
      aria-labelledby="desafio-questao-heading"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-8 space-y-6 shadow-xs"
    >
      {/* Progress & Meta bar */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-sky-800 dark:text-sky-400">
            Nível {getDifficultyLabel(difficulty)} · {getFormatLabel(currentQuestion.format)} · {currentQuestion.topic}
          </span>
          <span className="font-mono font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
            Questão {currentIndex + 1} de {questions.length}
          </span>
        </div>

        <div
          className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progresso do desafio: questão ${currentIndex + 1} de ${questions.length}`}
        >
          <div
            className="h-full bg-sky-700 dark:bg-sky-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Prompt */}
      <h2
        id="desafio-questao-heading"
        className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-slate-50 leading-snug"
      >
        {currentQuestion.prompt}
      </h2>

      {/* Options */}
      <div className="space-y-2.5" role="radiogroup" aria-label="Opções de resposta">
        {currentQuestion.options.map((option, idx) => {
          const isThisSelected = selectedAnswerIndex === idx;
          const isThisCorrect = idx === currentQuestion.correctIndex;

          let optionStyle =
            'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100';

          if (isAnswered) {
            if (isThisCorrect) {
              optionStyle =
                'border-emerald-500 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100 font-semibold';
            } else if (isThisSelected && !isThisCorrect) {
              optionStyle =
                'border-rose-500 dark:border-rose-600 bg-rose-50 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100';
            } else {
              optionStyle =
                'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 opacity-75';
            }
          }

          return (
            <button
              key={`${currentQuestion.id}-opt-${idx}`}
              type="button"
              role="radio"
              aria-checked={isThisSelected}
              disabled={isAnswered}
              onClick={() => handleSelectOption(idx)}
              className={`w-full text-left min-h-[48px] px-4 py-3 rounded-xl border flex items-start justify-between gap-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 disabled:cursor-default ${optionStyle}`}
            >
              <span className="text-sm leading-relaxed">{option}</span>
              {isAnswered && isThisCorrect && (
                <CheckCircle2
                  className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <XCircle
                  className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Immediate Feedback */}
      <div aria-live="polite">
        {isAnswered && (
          <div
            className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
              isCorrectAnswer
                ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40'
                : 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {isCorrectAnswer ? (
                <CheckCircle2
                  className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <XCircle
                  className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <div className="space-y-1.5">
                <p className="text-sm font-display font-bold text-slate-900 dark:text-slate-50">
                  {isCorrectAnswer
                    ? 'Resposta certa!'
                    : 'Não era a opção mais segura — vê o porquê:'}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Boa prática: {currentQuestion.bestPractice}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setPhase('setup')}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Cancelar e escolher nível</span>
        </button>

        {isAnswered && (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <span>
              {currentIndex + 1 < questions.length ? 'Próxima questão' : 'Ver resumo final'}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
