import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Cloud,
  GraduationCap,
  Lock,
  Mail,
  MessageSquare,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { DOMINO_SERVICES } from '../data/fortalezaData';
import { DOMINO_CLOSING_MESSAGE } from '../logic/fortalezaLogic';
import type { DominoScenario, DominoServiceId } from '../logic/fortalezaTypes';

function getServiceIcon(id: DominoServiceId) {
  switch (id) {
    case 'email':
      return Mail;
    case 'moodle':
      return GraduationCap;
    case 'm365':
      return Lock;
    case 'social':
      return MessageSquare;
    case 'cloud':
      return Cloud;
  }
}

export function DominoEffectActivity() {
  const [scenario, setScenario] = useState<DominoScenario>('reused');
  const [breachOriginId, setBreachOriginId] = useState<DominoServiceId>('social');
  const [mfaEnabled, setMfaEnabled] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [revealedCount, setRevealedCount] = useState<number>(0);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const timerId of timersRef.current) {
      window.clearTimeout(timerId);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  // Build ordered domino sequence starting from the breached origin
  const orderedServices = [
    ...DOMINO_SERVICES.filter((s) => s.id === breachOriginId),
    ...DOMINO_SERVICES.filter((s) => s.id !== breachOriginId),
  ];

  const runSimulation = (nextScenario: DominoScenario = scenario) => {
    clearTimers();
    setIsRunning(true);
    setRevealedCount(1);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setRevealedCount(orderedServices.length);
      setIsRunning(false);
      return;
    }

    orderedServices.forEach((_, idx) => {
      if (idx === 0) return;
      const delay = nextScenario === 'reused' ? idx * 420 : idx * 240;
      const id = window.setTimeout(() => {
        setRevealedCount(idx + 1);
        if (idx === orderedServices.length - 1) {
          setIsRunning(false);
        }
      }, delay);
      timersRef.current.push(id);
    });
  };

  const handleSelectScenario = (next: DominoScenario) => {
    setScenario(next);
    runSimulation(next);
  };

  const handleSelectOrigin = (origin: DominoServiceId) => {
    setBreachOriginId(origin);
    clearTimers();
    setIsRunning(false);
    setRevealedCount(0);
  };

  const hasStarted = revealedCount > 0;

  return (
    <div className="space-y-6">
      {/* Controls & Scenario Switcher */}
      <section
        aria-labelledby="domino-controlos-heading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs"
      >
        <div className="space-y-1">
          <h2
            id="domino-controlos-heading"
            className="text-xl font-display font-bold text-slate-900 dark:text-slate-50"
          >
            Simulação visual — O Efeito Dominó
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Escolhe uma conta onde ocorreu uma fuga fictícia de credenciais e compara o impacto quando reutilizas a mesma palavra-passe versus quando usas palavras-passe únicas.
          </p>
        </div>

        {/* Scenario toggle */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleSelectScenario('reused')}
            aria-pressed={scenario === 'reused'}
            className={`text-left rounded-xl border p-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              scenario === 'reused'
                ? 'border-rose-500 dark:border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-display font-bold text-slate-900 dark:text-slate-50">
                Cenário A — Reutilização da mesma palavra-passe
              </span>
              <ShieldAlert
                className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0"
                aria-hidden="true"
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Todas as cinco contas partilham a mesma palavra-passe fictícia.
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleSelectScenario('unique')}
            aria-pressed={scenario === 'unique'}
            className={`text-left rounded-xl border p-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              scenario === 'unique'
                ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-display font-bold text-slate-900 dark:text-slate-50">
                Cenário B — Utilização de palavras-passe únicas
              </span>
              <ShieldCheck
                className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0"
                aria-hidden="true"
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Cada serviço utiliza uma palavra-passe diferente e independente.
            </p>
          </button>
        </div>

        {/* Breach origin + MFA defense-in-depth + Run/Repeat button */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 w-full lg:w-auto">
            <label
              htmlFor="domino-origin-select"
              className="text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Serviço com fuga inicial:
            </label>
            <select
              id="domino-origin-select"
              value={breachOriginId}
              onChange={(e) => handleSelectOrigin(e.target.value as DominoServiceId)}
              className="w-full sm:w-auto min-h-[44px] lg:min-h-[40px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              {DOMINO_SERVICES.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>

            <label className="inline-flex items-center gap-2 min-h-[44px] lg:min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={mfaEnabled}
                onChange={(e) => setMfaEnabled(e.target.checked)}
                className="rounded accent-sky-700"
              />
              <span>Incluir camada de MFA nas restantes contas</span>
            </label>
          </div>

          <button
            type="button"
            onClick={() => runSimulation(scenario)}
            aria-label={hasStarted ? 'Repetir simulação do efeito dominó' : 'Iniciar simulação do efeito dominó'}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold w-full sm:w-auto hover:bg-sky-800 dark:hover:bg-sky-500 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            {hasStarted ? (
              <>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Repetir simulação</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Iniciar simulação</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Domino Visual Stage */}
      <section
        aria-labelledby="domino-cadeia-heading"
        aria-live="polite"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3
            id="domino-cadeia-heading"
            className="text-lg font-display font-bold text-slate-900 dark:text-slate-50"
          >
            {scenario === 'reused'
              ? 'Cadeia de propagação — Cenário A (mesma palavra-passe)'
              : 'Contenção do incidente — Cenário B (palavras-passe únicas)'}
          </h3>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {isRunning
              ? 'Simulação em curso...'
              : hasStarted
                ? 'Simulação concluída'
                : 'Pronto a simular'}
          </span>
        </div>

        {/* 5 Domino cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 px-1.5 sm:px-0">
          {orderedServices.map((service, index) => {
            const Icon = getServiceIcon(service.id);
            const isOrigin = index === 0;
            const isRevealed = index < revealedCount;

            // Determine visual & text status
            let statusLabel = 'Aguardando simulação';
            let cardClass =
              'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50';
            let tiltClass = '';
            let StateIcon = Lock;
            let stateIconClass = 'text-slate-500 dark:text-slate-400';

            if (isRevealed) {
              if (isOrigin) {
                statusLabel = 'Fuga inicial de credenciais';
                cardClass =
                  'border-rose-400 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/50';
                tiltClass = 'motion-safe:rotate-[-4deg] motion-safe:translate-y-1';
                StateIcon = Unlock;
                stateIconClass = 'text-rose-700 dark:text-rose-400';
              } else if (scenario === 'reused' && !mfaEnabled) {
                statusLabel = 'Comprometida por reutilização';
                cardClass =
                  'border-rose-300 dark:border-rose-800 bg-rose-50/80 dark:bg-rose-950/35';
                tiltClass = 'motion-safe:rotate-[-4deg] motion-safe:translate-y-1';
                StateIcon = AlertTriangle;
                stateIconClass = 'text-rose-700 dark:text-rose-400';
              } else if (scenario === 'reused' && mfaEnabled) {
                statusLabel = 'Palavra-passe exposta · MFA ajuda a travar';
                cardClass =
                  'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40';
                tiltClass = 'motion-safe:rotate-[-1deg]';
                StateIcon = ShieldAlert;
                stateIconClass = 'text-amber-800 dark:text-amber-300';
              } else {
                statusLabel = mfaEnabled
                  ? 'Protegida (única + MFA)'
                  : 'Protegida (palavra-passe única)';
                cardClass =
                  'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40';
                tiltClass = '';
                StateIcon = ShieldCheck;
                stateIconClass = 'text-emerald-700 dark:text-emerald-400';
              }
            }

            return (
              <div
                key={service.id}
                className={`rounded-2xl border p-4 flex flex-col justify-between space-y-3 transition-all duration-300 ${cardClass} ${tiltClass}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      #{index + 1}
                    </span>
                  </div>

                  <h4 className="text-sm font-display font-bold text-slate-900 dark:text-slate-50">
                    {service.name}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                    {service.schoolRole}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-200/80 dark:border-slate-700/80 flex items-start gap-1.5">
                  <StateIcon
                    className={`w-4 h-4 shrink-0 mt-0.5 ${stateIconClass}`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                    {statusLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic summary of outcome */}
        {hasStarted && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {scenario === 'reused' ? (
              mfaEnabled ? (
                <p>
                  Mesmo com a palavra-passe igual exposta na fuga inicial, a autenticação multifator dificulta o acesso automático às restantes contas. Ainda assim, reutilizar a palavra-passe obriga a alterá-la em todos os serviços afetados.
                </p>
              ) : (
                <p>
                  Quando a mesma palavra-passe é usada em vários serviços, basta uma única fuga externa para desencadear um efeito dominó: as outras contas ficam imediatamente em risco através de tentativas automáticas.
                </p>
              )
            ) : (
              <p>
                Como cada serviço tem a sua própria palavra-passe única, a fuga no serviço de origem não abre o correio eletrónico, o Moodle, o Microsoft 365 nem a nuvem. Basta resolver o incidente apenas na conta afetada.
              </p>
            )}
          </div>
        )}
      </section>

      {/* MFA Role & Non-absolutist clarification + Closing Message */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section
          aria-labelledby="domino-mfa-papel-heading"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-2.5 shadow-xs"
        >
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-50">
            <ShieldCheck className="w-5 h-5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <h3 id="domino-mfa-papel-heading" className="text-base font-display font-bold">
              O contributo da autenticação multifator
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            A autenticação multifator acrescenta uma barreira decisiva quando uma palavra-passe é exposta, porque exige uma verificação adicional. Contudo, nenhum mecanismo oferece uma garantia absoluta de proteção contra todos os ataques: a segurança resulta da combinação de palavras-passe únicas, MFA resistente a phishing e atenção crítica perante pedidos suspeitos.
          </p>
        </section>

        <section
          aria-labelledby="domino-conclusao-heading"
          className="bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-2xl p-4 sm:p-6 flex flex-col justify-center space-y-2"
        >
          <h3
            id="domino-conclusao-heading"
            className="text-xs font-bold uppercase tracking-wide text-sky-800 dark:text-sky-300"
          >
            Ideia-chave a reter
          </h3>
          <p className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
            «{DOMINO_CLOSING_MESSAGE}»
          </p>
        </section>
      </div>
    </div>
  );
}
