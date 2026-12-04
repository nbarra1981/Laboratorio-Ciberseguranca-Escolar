import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  KeyRound,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { StationComponentProps } from '../../core/types';
import { DominoEffectActivity } from './components/DominoEffectActivity';
import { FortressChallengeActivity } from './components/FortressChallengeActivity';
import { FortressVisual } from './components/FortressVisual';
import { MfaSimulatorActivity } from './components/MfaSimulatorActivity';
import { PasswordLabActivity } from './components/PasswordLabActivity';
import {
  FORTALEZA_INTRO,
  FORTALEZA_SUBTITLE,
  FORTALEZA_TITLE,
} from './logic/fortalezaLogic';
import type { FortalezaView } from './logic/fortalezaTypes';

interface ActivityCardDefinition {
  id: Exclude<FortalezaView, 'home'>;
  number: number;
  title: string;
  description: string;
  buttonLabel: string;
  Icon: typeof KeyRound;
}

const ACTIVITIES: readonly ActivityCardDefinition[] = [
  {
    id: 'passwords',
    number: 1,
    title: 'Laboratório de Palavras-passe',
    description:
      'Testa palavras-passe exclusivamente fictícias, descobre o que torna uma combinação previsível, gera frases-passe seguras e conhece gestores como KeePassXC e Bitwarden.',
    buttonLabel: 'Abrir Laboratório de Palavras-passe',
    Icon: KeyRound,
  },
  {
    id: 'mfa',
    number: 2,
    title: 'Simulador de Autenticação Multifator',
    description:
      'Explora os três fatores de autenticação e decide como responder a pedidos legítimos, notificações inesperadas e tentativas de fraude num computador e telemóvel fictícios.',
    buttonLabel: 'Abrir Simulador MFA',
    Icon: Smartphone,
  },
  {
    id: 'domino',
    number: 3,
    title: 'O Efeito Dominó',
    description:
      'Observa visualmente como reutilizar a mesma palavra-passe expõe correio eletrónico, Moodle, Microsoft 365, redes sociais e nuvem após uma única fuga de dados.',
    buttonLabel: 'Abrir O Efeito Dominó',
    Icon: Layers,
  },
  {
    id: 'challenge',
    number: 4,
    title: 'Desafio da Fortaleza',
    description:
      'Responde a 10 questões práticas em três níveis de dificuldade (Iniciado, Intermédio ou Avançado) com explicação imediata e recomendações personalizadas.',
    buttonLabel: 'Abrir Desafio da Fortaleza',
    Icon: Award,
  },
];

export function FortalezaStation({ onBackToHub }: StationComponentProps) {
  const [activeView, setActiveView] = useState<FortalezaView>('home');

  const currentActivity = ACTIVITIES.find((a) => a.id === activeView);

  if (activeView === 'home') {
    return (
      <div className="space-y-8 pb-8">
        {/* Station Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 flex flex-col justify-between shadow-xs">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-sky-800 dark:text-sky-400">
                  Estação 4 · Funcionamento 100% local no navegador
                </span>
                <button
                  type="button"
                  onClick={onBackToHub}
                  aria-label="Regressar ao Painel Principal do Laboratório"
                  className="inline-flex items-center gap-1.5 min-h-[44px] lg:min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Regressar ao Laboratório</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <h1 className="text-2xl min-[375px]:text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-slate-50 leading-tight">
                  {FORTALEZA_TITLE}
                </h1>
                <p className="text-base sm:text-lg font-display font-semibold text-sky-800 dark:text-sky-400">
                  {FORTALEZA_SUBTITLE}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {FORTALEZA_INTRO}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
              <ShieldCheck
                className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span>
                Privacidade garantida: nenhuma palavra-passe fictícia ou resposta é armazenada ou enviada para fora do teu dispositivo.
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <FortressVisual />
          </div>
        </section>

        {/* 4 Interactive Activity Cards */}
        <section aria-labelledby="fortaleza-atividades-heading" className="space-y-4">
          <div className="space-y-1">
            <h2
              id="fortaleza-atividades-heading"
              className="text-2xl font-display font-bold text-slate-900 dark:text-slate-50"
            >
              Atividades da Fortaleza Digital
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Escolhe qualquer atividade para explorar ao teu ritmo. Podes regressar a este menu quando quiseres.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ACTIVITIES.map((activity) => {
              const Icon = activity.Icon;
              return (
                <article
                  key={activity.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:border-sky-300 dark:hover:border-sky-700 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        Atividade {activity.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-display font-bold text-slate-900 dark:text-slate-50">
                      {activity.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activity.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveView(activity.id)}
                      aria-label={`${activity.buttonLabel}: ${activity.title}`}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold w-full sm:w-auto hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                    >
                      <span>Aceder à atividade</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Sub-navigation bar inside activities */}
      <nav
        aria-label="Navegação da Estação A Fortaleza Digital"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-sky-800 dark:text-sky-400">
              {FORTALEZA_TITLE} · Atividade {currentActivity?.number}
            </p>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-slate-50">
              {currentActivity?.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveView('home')}
              aria-label="Regressar ao ecrã inicial de A Fortaleza Digital"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Regressar à Fortaleza Digital</span>
            </button>
          </div>
        </div>

        {/* Quick activity switcher */}
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          {ACTIVITIES.map((act) => {
            const isActive = act.id === activeView;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => setActiveView(act.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-left sm:text-center min-h-[44px] lg:min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isActive
                    ? 'bg-sky-700 dark:bg-sky-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-slate-700'
                }`}
              >
                {act.number}. {act.title}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Activity View (keyed to cleanly reset temporary state on switch) */}
      {activeView === 'passwords' && <PasswordLabActivity key="passwords" />}
      {activeView === 'mfa' && <MfaSimulatorActivity key="mfa" />}
      {activeView === 'domino' && <DominoEffectActivity key="domino" />}
      {activeView === 'challenge' && (
        <FortressChallengeActivity
          key="challenge"
          onReturnToStationHome={() => setActiveView('home')}
        />
      )}
    </div>
  );
}
