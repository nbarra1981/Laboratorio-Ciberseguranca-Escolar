import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Lock,
  MonitorCheck,
  ShieldCheck,
  Target,
  Trash2,
  Users,
} from 'lucide-react';
import { stationsRegistry } from '../core/stationsRegistry';
import type { StationId } from '../core/types';

interface LabHubProps {
  hasSavedProgress: boolean;
  onSelectStation: (stationId: StationId) => void;
  onClearProgress: () => void;
}

export function LabHub({
  hasSavedProgress,
  onSelectStation,
  onClearProgress,
}: LabHubProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const activeCount = stationsRegistry.filter((s) => s.status === 'active').length;
  const upcomingCount = stationsRegistry.length - activeCount;

  return (
    <div className="space-y-12 pb-10">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 flex flex-col justify-between shadow-xs transition-colors">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-sky-800 dark:text-sky-400">
              Ambiente Educativo Modular · Segurança Digital Escolar
            </p>
            <h1 className="text-2xl min-[375px]:text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-slate-50 leading-tight text-balance">
              Laboratório de Cibersegurança
            </h1>
            <p className="text-sm min-[375px]:text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Espaço interativo de aprendizagem prática dedicado à literacia digital e à proteção da informação em contexto escolar. Através de estações autónomas e temáticas, transforma desafios reais do quotidiano da escola em experiências práticas de descoberta e prevenção.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-800 dark:text-sky-400">
                  <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Público-alvo</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <strong>Alunos, professores e pessoal não docente</strong>, com atividades adaptadas às responsabilidades digitais de cada elemento da comunidade educativa.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-400">
                  <Target className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Objetivo principal</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  Capacitar a escola para <strong>reconhecer ameaças, proteger dados e adotar boas práticas de ciber-higiene</strong> com pensamento crítico e autonomia.
                </p>
              </div>
            </div>

            {hasSavedProgress && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearProgress}
                  aria-label="Limpar progresso guardado localmente no dispositivo"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/60 hover:text-rose-800 dark:hover:text-rose-300 hover:border-rose-200 dark:hover:border-rose-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>Limpar progresso</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Hero Visual */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 overflow-hidden shadow-xs flex">
          {!imageFailed ? (
            <img
              src="/src/assets/images/lab_informatica_hero_1795273882491.jpg"
              alt="Ilustração de um laboratório de informática escolar com ecrãs sobre cibersegurança"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-52 min-[375px]:h-60 sm:h-72 lg:h-full object-cover dark:brightness-90 dark:contrast-105"
            />
          ) : (
            <div className="w-full h-52 min-[375px]:h-60 sm:h-72 lg:h-full bg-gradient-to-br from-sky-50 via-slate-50 to-emerald-50 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950 flex flex-col items-center justify-center p-6 text-center">
              <ShieldCheck className="w-12 h-12 text-sky-700 dark:text-sky-400 mb-3" aria-hidden="true" />
              <p className="font-display font-bold text-slate-900 dark:text-slate-50">
                Estações de Aprendizagem Digital
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Cibersegurança prática em ambiente escolar
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stations Registry Grid */}
      <section id="estacoes" aria-labelledby="estacoes-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2
              id="estacoes-heading"
              className="text-2xl font-display font-bold text-slate-900 dark:text-slate-50"
            >
              Estações de Aprendizagem
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Seleciona a estação ativa para começar a trabalhar ou consulta as próximas estações previstas para o laboratório.
            </p>
          </div>
          <p className="text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
            {activeCount} {activeCount === 1 ? 'estação ativa' : 'estações ativas'} · {upcomingCount} em preparação
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {stationsRegistry.map((station) => {
            const isActive = station.status === 'active';
            return (
              <article
                key={station.id}
                className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-colors ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 border-sky-200 dark:border-sky-800/80 shadow-xs'
                    : 'bg-slate-100/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="space-y-3">
                  {/* Metadata inline line — zero pill enclosures */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-semibold ${
                        isActive
                          ? 'text-sky-800 dark:text-sky-400'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {isActive
                        ? `Estação ${station.number}`
                        : `Estação ${station.number} · Próxima estação em breve`}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                      {station.estimatedTime}
                    </span>
                  </div>

                  <h3
                    className={`text-lg sm:text-xl font-display font-bold ${
                      isActive
                        ? 'text-slate-900 dark:text-slate-50'
                        : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {station.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {station.description}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                    Temas: {station.topics.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {station.methodology}
                  </span>

                  {isActive ? (
                    <button
                      type="button"
                      onClick={() => onSelectStation(station.id)}
                      aria-label={`Entrar na Estação ${station.number}: ${station.title}`}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-lg bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400"
                    >
                      <span>Entrar na estação</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 min-h-[40px] sm:px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 whitespace-nowrap shrink-0">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Próxima estação em breve</span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Methodology & Privacy Principles */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div
          id="metodologia"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-2.5 transition-colors"
        >
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-slate-50">
            <BookOpen className="w-5 h-5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <h2 className="text-lg font-display font-bold">
              Aprendizagem ativa, prática e reflexiva
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Em vez de leitura passiva, cada atividade desafia alunos, professores e pessoal não docente a analisar situações concretas do dia a dia escolar, identificar riscos, questionar decisões e consolidar boas práticas de ciber-higiene com autonomia.
          </p>
        </div>

        <div
          id="privacidade"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-2.5 transition-colors"
        >
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-slate-50">
            <Lock className="w-5 h-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <h2 className="text-lg font-display font-bold">
              Privacidade e funcionamento transparente
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Sem registo de utilizadores nem recolha de dados pessoais. O progresso fica guardado apenas no dispositivo, e as funcionalidades interativas de voz ou tutoria comunicam de forma segura sem armazenamento permanente de gravações, imagens ou conversas.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 pt-1">
            <MonitorCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span>Compatível com computadores, portáteis, tablets e projeção em sala.</span>
          </div>
        </div>
      </section>
    </div>
  );
}
