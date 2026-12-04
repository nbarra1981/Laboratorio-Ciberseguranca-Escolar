import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Fingerprint,
  KeyRound,
  Laptop,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  XCircle,
} from 'lucide-react';
import { MFA_FACTORS, MFA_MECHANISMS } from '../data/fortalezaData';
import type { MfaScenarioId } from '../logic/fortalezaTypes';

interface ScenarioChoiceOutcome {
  isSafe: boolean;
  title: string;
  consequence: string;
  takeaway: string;
}

interface MfaScenarioDefinition {
  id: MfaScenarioId;
  number: number;
  shortTitle: string;
  title: string;
  computerTitle: string;
  computerAccount: string;
  computerBody: string;
  phoneTitle: string;
  phoneSubtitle: string;
  phoneBadge: string;
  safeActionLabel: string;
  riskyActionLabel: string;
  safeOutcome: ScenarioChoiceOutcome;
  riskyOutcome: ScenarioChoiceOutcome;
}

const MFA_SCENARIOS: readonly MfaScenarioDefinition[] = [
  {
    id: 'password_only',
    number: 1,
    shortTitle: 'Apenas palavra-passe',
    title: 'Situação 1 — Conta protegida apenas por palavra-passe',
    computerTitle: 'Portal Escolar Fictício',
    computerAccount: 'conta.ficticia@escola-exemplo.pt',
    computerBody:
      'Alguém obteve uma palavra-passe fictícia reutilizada noutra plataforma e tenta entrar nesta conta que ainda não tem segundo fator.',
    phoneTitle: 'Sem segundo fator ativo',
    phoneSubtitle: 'Nenhuma confirmação extra configurada',
    phoneBadge: 'Estado: Apenas 1 fator (algo que sabes)',
    safeActionLabel: 'Ativar MFA antes de continuar',
    riskyActionLabel: 'Entrar apenas com a palavra-passe',
    safeOutcome: {
      isSafe: true,
      title: 'Decisão protetora: adicionaste uma segunda barreira',
      consequence:
        'Mesmo que a palavra-passe seja descoberta numa fuga de dados, o acesso fica bloqueado sem o segundo fator no teu dispositivo.',
      takeaway:
        'Uma única camada não chega para contas importantes como o correio eletrónico ou o portal escolar.',
    },
    riskyOutcome: {
      isSafe: false,
      title: 'Acesso exposto: a conta abriu de imediato',
      consequence:
        'Quem possuir a palavra-passe entra diretamente na conta, sem que o utilizador legítimo receba qualquer aviso ou pedido de confirmação.',
      takeaway:
        'Proteger contas apenas com palavra-passe deixa toda a segurança dependente de um único segredo.',
    },
  },
  {
    id: 'password_plus_mfa',
    number: 2,
    shortTitle: 'Palavra-passe + 2.º fator',
    title: 'Situação 2 — Palavra-passe e segundo fator legítimo',
    computerTitle: 'Moodle · Início de sessão iniciado por ti',
    computerAccount: 'ana.aluno.ficticio@escola-exemplo.pt',
    computerBody:
      'Introduziste a tua palavra-passe fictícia no computador da sala de aula. O sistema pede agora o código temporário da aplicação autenticadora.',
    phoneTitle: 'Aplicação Autenticadora',
    phoneSubtitle: 'Portal Moodle · Pedido iniciado agora por ti',
    phoneBadge: 'Código fictício válido: 482 915',
    safeActionLabel: 'Confirmar código legítimo (482 915)',
    riskyActionLabel: 'Desativar MFA por achar trabalhoso',
    safeOutcome: {
      isSafe: true,
      title: 'Autenticação concluída com duas camadas',
      consequence:
        'Combinaste «algo que sabes» (palavra-passe) com «algo que tens» (código temporário no teu telemóvel). A sessão iniciou em segurança.',
      takeaway:
        'Quando foste tu a iniciar o acesso e confirmaste o serviço correto, a verificação MFA confirma a tua identidade.',
    },
    riskyOutcome: {
      isSafe: false,
      title: 'Proteção removida desnecessariamente',
      consequence:
        'Desligar a autenticação multifator poupa poucos segundos hoje, mas deixa a conta vulnerável a qualquer fuga ou adivinhação de palavra-passe.',
      takeaway:
        'Mantém o segundo fator ativo e recorre a métodos rápidos e seguros como passkeys ou aplicações autenticadoras.',
    },
  },
  {
    id: 'unexpected_prompt',
    number: 3,
    shortTitle: 'Pedido não solicitado',
    title: 'Situação 3 — Pedido de autenticação não solicitado',
    computerTitle: 'O teu computador está bloqueado',
    computerAccount: 'docente.ficticio@escola-exemplo.pt',
    computerBody:
      'Não estás a tentar iniciar sessão em nenhum serviço neste momento, mas o teu telemóvel acaba de vibrar com um pedido de aprovação.',
    phoneTitle: 'Notificação de Aprovação',
    phoneSubtitle: 'Microsoft 365 · Localização desconhecida · 22:41',
    phoneBadge: 'Aprovar início de sessão suspeito?',
    safeActionLabel: 'Rejeitar pedido e alterar palavra-passe',
    riskyActionLabel: 'Aprovar para o aviso desaparecer',
    safeOutcome: {
      isSafe: true,
      title: 'Intrusão travada a tempo',
      consequence:
        'Bloqueaste a entrada de terceiros. Como o pedido apareceu, sabes também que alguém já descobriu a tua palavra-passe e deves alterá-la logo.',
      takeaway:
        'Nunca aproves um pedido de autenticação que não tenhas iniciado tu próprio.',
    },
    riskyOutcome: {
      isSafe: false,
      title: 'Conta comprometida por distração ou fadiga',
      consequence:
        'Ao aprovar uma notificação inesperada, abriste a porta ao atacante que já tinha obtido a tua palavra-passe.',
      takeaway:
        'Perante pedidos repetidos ou fora de horas, rejeita sempre e altera imediatamente a palavra-passe.',
    },
  },
  {
    id: 'phishing_code',
    number: 4,
    shortTitle: 'Pedido de partilha de código',
    title: 'Situação 4 — Pedido fraudulento de partilha de código',
    computerTitle: 'Mensagem suspeita recebida',
    computerAccount: 'tecnico-falso@suporte-ficticio.invalid',
    computerBody:
      '«Olá! Estamos a atualizar o correio escolar. Responde já com o código de 6 dígitos que recebeste no telemóvel para não perderes o acesso.»',
    phoneTitle: 'Código Temporário Fictício',
    phoneSubtitle: 'Código: 739 104 · Uso estritamente pessoal',
    phoneBadge: 'Aviso: nunca partilhes este código',
    safeActionLabel: 'Recusar partilha e denunciar tentativa',
    riskyActionLabel: 'Partilhar o código 739 104 na mensagem',
    safeOutcome: {
      isSafe: true,
      title: 'Tentativa de burla neutralizada',
      consequence:
        'Protegeste a conta ao recusar entregar o código temporário. Nenhuma equipa informática legítima precisa do teu código de verificação.',
      takeaway:
        'Nunca partilhes códigos de autenticação com terceiros, seja por telefone, mensagem ou correio eletrónico.',
    },
    riskyOutcome: {
      isSafe: false,
      title: 'O atacante concluiu o acesso com o teu código',
      consequence:
        'Ao entregar o código de verificação a outra pessoa, permitiste que assumisse a tua identidade perante o sistema e acedesse à conta.',
      takeaway:
        'Os códigos MFA são individuais e intransmissíveis. Pedidos urgentes para os enviares são um sinal claro de fraude.',
    },
  },
];

function getFactorIcon(id: 'know' | 'have' | 'are') {
  switch (id) {
    case 'know':
      return KeyRound;
    case 'have':
      return Smartphone;
    case 'are':
      return Fingerprint;
  }
}

function getPhishingLevelClasses(level: 'Baixa' | 'Moderada' | 'Elevada') {
  switch (level) {
    case 'Baixa':
      return 'text-rose-800 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800';
    case 'Moderada':
      return 'text-amber-900 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800';
    case 'Elevada':
      return 'text-emerald-900 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800';
  }
}

export function MfaSimulatorActivity() {
  const [selectedScenarioId, setSelectedScenarioId] =
    useState<MfaScenarioId>('password_only');
  const [decisions, setDecisions] = useState<Partial<Record<MfaScenarioId, 'safe' | 'risky'>>>({});

  const activeScenario =
    MFA_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? MFA_SCENARIOS[0];
  const currentDecision = decisions[activeScenario.id];
  const activeOutcome =
    currentDecision === 'safe'
      ? activeScenario.safeOutcome
      : currentDecision === 'risky'
        ? activeScenario.riskyOutcome
        : null;

  const handleChoose = (choice: 'safe' | 'risky') => {
    setDecisions((prev) => ({
      ...prev,
      [activeScenario.id]: choice,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Privacy & fictional notice */}
      <div
        role="note"
        className="rounded-2xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 p-4 flex items-start gap-3"
      >
        <ShieldCheck
          className="w-5 h-5 text-sky-700 dark:text-sky-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
          Simulação totalmente local com contas, notificações e códigos exclusivamente fictícios. Nunca são pedidos números de telefone, dados biométricos nem credenciais reais.
        </p>
      </div>

      {/* 3 Authentication Factors */}
      <section aria-labelledby="fatores-mfa-heading" className="space-y-3">
        <div>
          <h2
            id="fatores-mfa-heading"
            className="text-xl font-display font-bold text-slate-900 dark:text-slate-50"
          >
            Os três fatores tradicionais de autenticação
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            A autenticação multifator (MFA) combina pelo menos dois tipos diferentes de prova para confirmar que és mesmo tu a entrar na conta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MFA_FACTORS.map((factor) => {
            const Icon = getFactorIcon(factor.id);
            return (
              <article
                key={factor.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
                    {factor.title}
                  </h3>
                </div>
                <p className="text-xs font-semibold text-sky-800 dark:text-sky-300">
                  Exemplos: {factor.examples}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {factor.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Dual-Device Simulator */}
      <section
        aria-labelledby="simulador-mfa-heading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-6 shadow-xs"
      >
        <div className="space-y-1">
          <h2
            id="simulador-mfa-heading"
            className="text-xl font-display font-bold text-slate-900 dark:text-slate-50"
          >
            Simulador interativo de situações MFA
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Escolhe cada uma das quatro situações, observa o computador e o telemóvel fictícios e decide como agir.
          </p>
        </div>

        {/* Scenario selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {MFA_SCENARIOS.map((scenario) => {
            const isSelected = scenario.id === activeScenario.id;
            const decided = decisions[scenario.id];
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => setSelectedScenarioId(scenario.id)}
                aria-pressed={isSelected}
                aria-label={`Selecionar ${scenario.title}`}
                className={`text-left min-h-[48px] px-3.5 py-2.5 rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isSelected
                    ? 'bg-sky-700 dark:bg-sky-600 text-white border-sky-700 dark:border-sky-600'
                    : 'bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono opacity-90">
                  <span>Situação {scenario.number}</span>
                  {decided === 'safe' && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`}
                      aria-hidden="true"
                    />
                  )}
                  {decided === 'risky' && (
                    <AlertTriangle
                      className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-amber-600 dark:text-amber-400'}`}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="text-xs sm:text-sm font-semibold mt-0.5 leading-snug">
                  {scenario.shortTitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active scenario header */}
        <div className="space-y-4">
          <h3 className="text-lg font-display font-bold text-slate-900 dark:text-slate-50">
            {activeScenario.title}
          </h3>

          {/* Visual fictional Computer & Smartphone */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Fictional Computer */}
            <div className="lg:col-span-7 rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-4 flex flex-col justify-between">
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 sm:p-5 space-y-3 flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-800 dark:text-sky-400 shrink-0">
                    <Laptop className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Computador fictício</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 min-w-0 break-all">
                    {activeScenario.computerAccount}
                  </span>
                </div>

                <p className="text-sm font-bold text-slate-900 dark:text-slate-50">
                  {activeScenario.computerTitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeScenario.computerBody}
                </p>
              </div>
              <div className="mt-3 mx-auto w-28 h-2 rounded-full bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
            </div>

            {/* Fictional Smartphone */}
            <div className="lg:col-span-5 rounded-3xl border-2 border-slate-400 dark:border-slate-600 bg-slate-900 dark:bg-slate-950 p-4 text-slate-100 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2 border-b border-slate-800">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-sky-300">
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    Telemóvel fictício
                  </span>
                  <span className="font-mono">SIMULAÇÃO</span>
                </div>

                <div className="rounded-xl bg-slate-800/90 border border-slate-700 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <Lock className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                    <span>{activeScenario.phoneTitle}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeScenario.phoneSubtitle}
                  </p>
                  <p className="font-mono text-xs sm:text-sm font-semibold text-amber-300 pt-1">
                    {activeScenario.phoneBadge}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleChoose('safe')}
                  aria-pressed={currentDecision === 'safe'}
                  className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    currentDecision === 'safe'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-700/90 hover:bg-emerald-600 text-white'
                  }`}
                >
                  {activeScenario.safeActionLabel}
                </button>

                <button
                  type="button"
                  onClick={() => handleChoose('risky')}
                  aria-pressed={currentDecision === 'risky'}
                  className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                    currentDecision === 'risky'
                      ? 'bg-rose-700 text-white border-rose-500'
                      : 'bg-slate-800 hover:bg-rose-950 text-slate-200 border-slate-600'
                  }`}
                >
                  {activeScenario.riskyActionLabel}
                </button>
              </div>
            </div>
          </div>

          {/* Immediate Decision Feedback */}
          <div aria-live="polite">
            {activeOutcome ? (
              <div
                className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
                  activeOutcome.isSafe
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40'
                    : 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {activeOutcome.isSafe ? (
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
                    <h4 className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-slate-50">
                      {activeOutcome.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {activeOutcome.consequence}
                    </p>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                      Lição prática: {activeOutcome.takeaway}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Escolhe uma das decisões no telemóvel fictício para observar a consequência imediata.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Comparison of 5 MFA Mechanisms */}
      <section aria-labelledby="mecanismos-mfa-heading" className="space-y-4">
        <div className="space-y-1">
          <h2
            id="mecanismos-mfa-heading"
            className="text-xl font-display font-bold text-slate-900 dark:text-slate-50"
          >
            Comparação de mecanismos de autenticação multifator
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Nem todos os mecanismos oferecem o mesmo nível de proteção contra phishing. Conhece as vantagens e limitações de cada opção.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MFA_MECHANISMS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-display font-bold text-slate-900 dark:text-slate-50">
                  {item.name}
                </h3>
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-md border text-xs font-bold ${getPhishingLevelClasses(item.phishingProtection)}`}
                >
                  Proteção contra phishing: {item.phishingProtection}
                </span>
              </div>

              <div className="space-y-1.5 text-xs sm:text-sm">
                <p className="text-slate-700 dark:text-slate-200">
                  <strong className="text-emerald-800 dark:text-emerald-300">Vantagens:</strong>{' '}
                  {item.advantages}
                </p>
                <p className="text-slate-700 dark:text-slate-300">
                  <strong className="text-amber-800 dark:text-amber-300">Limitações:</strong>{' '}
                  {item.limitations}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Golden rule reinforcement */}
        <div className="rounded-2xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-4 sm:p-5 flex items-start gap-3">
          <ShieldAlert
            className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm font-semibold text-rose-950 dark:text-rose-100 leading-relaxed">
            Regra essencial: nunca partilhes códigos de autenticação com terceiros (nem com quem diga ser suporte técnico) e nunca aproves pedidos de autenticação que não tenhas solicitado.
          </p>
        </div>
      </section>
    </div>
  );
}
