import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  HelpCircle,
  KeyRound,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  ShieldEllipsis,
  Trash2,
  Vault,
} from 'lucide-react';
import {
  FICTIONAL_PASSWORD_EXAMPLES,
  FICTIONAL_PASSWORD_WARNING,
  analyzeFictionalPassword,
  generateCryptoPassphrase,
  generateCryptoPassword,
} from '../logic/fortalezaLogic';
import type { PasswordStrengthLevel } from '../logic/fortalezaTypes';

function getStrengthTheme(level: PasswordStrengthLevel) {
  switch (level) {
    case 'muito_fraca':
      return {
        barClass: 'bg-rose-600 dark:bg-rose-500',
        badgeClass:
          'text-rose-800 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800',
        Icon: ShieldAlert,
      };
    case 'fraca':
      return {
        barClass: 'bg-amber-600 dark:bg-amber-500',
        badgeClass:
          'text-amber-900 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800',
        Icon: AlertTriangle,
      };
    case 'razoavel':
      return {
        barClass: 'bg-sky-600 dark:bg-sky-500',
        badgeClass:
          'text-sky-900 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800',
        Icon: ShieldEllipsis,
      };
    case 'robusta':
      return {
        barClass: 'bg-emerald-600 dark:bg-emerald-500',
        badgeClass:
          'text-emerald-900 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800',
        Icon: ShieldCheck,
      };
  }
}

export function PasswordLabActivity() {
  const [fictionalInput, setFictionalInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showSteps, setShowSteps] = useState<boolean>(false);

  // Random password generator state
  const [pwLength, setPwLength] = useState<number>(16);
  const [includeUpper, setIncludeUpper] = useState<boolean>(true);
  const [includeLower, setIncludeLower] = useState<boolean>(true);
  const [includeDigits, setIncludeDigits] = useState<boolean>(true);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(true);
  const [generatedPassword, setGeneratedPassword] = useState<string>('');
  const [copiedTarget, setCopiedTarget] = useState<'password' | 'passphrase' | null>(null);

  // Passphrase generator state
  const [wordCount, setWordCount] = useState<number>(4);
  const [separator, setSeparator] = useState<'-' | '_' | ' '>('-');
  const [capitalizeWords, setCapitalizeWords] = useState<boolean>(false);
  const [appendDigit, setAppendDigit] = useState<boolean>(false);
  const [generatedPassphrase, setGeneratedPassphrase] = useState<string>('');

  const analysis = useMemo(
    () => analyzeFictionalPassword(fictionalInput),
    [fictionalInput],
  );
  const strengthTheme = getStrengthTheme(analysis.level);
  const StrengthIcon = strengthTheme.Icon;

  const hasSelectedCharSet =
    includeUpper || includeLower || includeDigits || includeSymbols;

  const activeExample = FICTIONAL_PASSWORD_EXAMPLES.find(
    (ex) => ex.value === fictionalInput,
  );

  const handleGenerateRandomPassword = () => {
    if (!hasSelectedCharSet) return;
    const next = generateCryptoPassword({
      length: pwLength,
      includeUpper,
      includeLower,
      includeDigits,
      includeSymbols,
    });
    setGeneratedPassword(next);
    setFictionalInput(next);
    setCopiedTarget(null);
  };

  const handleGeneratePassphrase = () => {
    const next = generateCryptoPassphrase({
      wordCount,
      separator,
      capitalize: capitalizeWords,
      appendDigit,
    });
    setGeneratedPassphrase(next);
    setFictionalInput(next);
    setCopiedTarget(null);
  };

  const handleCopyText = async (value: string, target: 'password' | 'passphrase') => {
    if (!value) return;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((prev) => (prev === target ? null : prev));
      }, 2200);
    } catch {
      setCopiedTarget(null);
    }
  };

  const handleClearAnalyzer = () => {
    setFictionalInput('');
    setShowSteps(false);
  };

  const handleClearGeneratedPassword = () => {
    setGeneratedPassword('');
    setCopiedTarget((prev) => (prev === 'password' ? null : prev));
  };

  const handleClearGeneratedPassphrase = () => {
    setGeneratedPassphrase('');
    setCopiedTarget((prev) => (prev === 'passphrase' ? null : prev));
  };

  return (
    <div className="space-y-6">
      {/* Permanent safety warning */}
      <div
        role="note"
        aria-label="Aviso permanente de privacidade"
        className="rounded-2xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 p-4 sm:p-5 flex items-start gap-3.5"
      >
        <AlertTriangle
          className="w-5 h-5 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="text-sm font-bold text-amber-950 dark:text-amber-100">
            {FICTIONAL_PASSWORD_WARNING}
          </p>
          <p className="text-xs text-amber-900 dark:text-amber-200">
            Todo o processamento decorre localmente no teu navegador e nada é guardado, registado ou enviado.
          </p>
        </div>
      </div>

      {/* Analyzer section */}
      <section
        aria-labelledby="analisador-heading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs"
      >
        <div className="space-y-1">
          <h2
            id="analisador-heading"
            className="text-xl font-display font-bold text-slate-900 dark:text-slate-50"
          >
            1. Analisador de palavras-passe fictícias
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Experimenta escrever uma combinação fictícia ou escolhe um dos exemplos abaixo para perceber o que reforça ou fragiliza uma palavra-passe.
          </p>
        </div>

        {/* Input row */}
        <div className="space-y-2">
          <label
            htmlFor="fictional-password-input"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            Palavra-passe ou frase-passe exclusivamente fictícia
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <input
                id="fictional-password-input"
                type={showPassword ? 'text' : 'password'}
                value={fictionalInput}
                onChange={(e) => setFictionalInput(e.target.value)}
                autoComplete="off"
                spellCheck={false}
                placeholder="Ex.: farol-caderno-pinheiro-bussola"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 font-mono text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 dark:focus:ring-sky-400"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={
                  showPassword
                    ? 'Ocultar caracteres da palavra-passe fictícia'
                    : 'Mostrar caracteres da palavra-passe fictícia'
                }
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                {showPassword ? (
                  <>
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                    <span>Ocultar</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>Mostrar</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClearAnalyzer}
                aria-label="Limpar palavra-passe fictícia do analisador"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/60 hover:text-rose-800 dark:hover:text-rose-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Limpar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Predefined fictional examples */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Exemplos fictícios predefinidos para testar:
          </p>
          <div className="flex flex-wrap gap-2">
            {FICTIONAL_PASSWORD_EXAMPLES.map((example) => {
              const isSelected = fictionalInput === example.value;
              return (
                <button
                  key={example.id}
                  type="button"
                  onClick={() => setFictionalInput(example.value)}
                  aria-pressed={isSelected}
                  aria-label={`Testar exemplo fictício ${example.label}`}
                  className={`min-h-[44px] lg:min-h-[40px] px-3 py-1.5 rounded-lg border font-mono text-xs text-left break-all transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isSelected
                      ? 'bg-sky-700 dark:bg-sky-600 text-white border-sky-700 dark:border-sky-600 font-semibold'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-slate-700'
                  }`}
                >
                  {example.label}
                </button>
              );
            })}
          </div>
          {activeExample && (
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Nota sobre este exemplo: {activeExample.note}
            </p>
          )}
        </div>

        {/* Visual Strength Indicator (Pedagogical estimate) */}
        <div
          aria-live="polite"
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-bold ${strengthTheme.badgeClass}`}
              >
                <StrengthIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{analysis.label}</span>
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-300">
                Estimativa pedagógica
              </span>
            </div>

            <span className="text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
              Comprimento: {analysis.length} {analysis.length === 1 ? 'caráter' : 'caracteres'}
            </span>
          </div>

          <div
            className="h-3 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden"
            role="progressbar"
            aria-valuenow={analysis.meterPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Robustez pedagógica: ${analysis.label}`}
          >
            <div
              className={`h-full transition-all duration-300 ${strengthTheme.barClass}`}
              style={{ width: `${analysis.meterPercent}%` }}
            />
          </div>

          {/* 4-tier legend */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className={analysis.level === 'muito_fraca' ? 'font-bold text-rose-700 dark:text-rose-300' : ''}>
              1. Muito fraca
            </span>
            <span className={analysis.level === 'fraca' ? 'font-bold text-amber-800 dark:text-amber-300' : ''}>
              2. Fraca
            </span>
            <span className={analysis.level === 'razoavel' ? 'font-bold text-sky-800 dark:text-sky-300' : ''}>
              3. Razoável
            </span>
            <span className={analysis.level === 'robusta' ? 'font-bold text-emerald-800 dark:text-emerald-300' : ''}>
              4. Robusta
            </span>
          </div>

          {/* Immediate issues & suggestions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                Problemas identificados
              </h3>
              {analysis.issues.length > 0 ? (
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                  {analysis.issues.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Não foram detetados padrões comuns, sequências ou repetições óbvias.</span>
                </p>
              )}
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                Sugestões de melhoria
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                {analysis.suggestions.map((suggestion) => (
                  <li key={suggestion}>{suggestion}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Nota: uma palavra curta com maiúscula, algarismo e símbolo continua vulnerável; privilegia comprimento e imprevisibilidade.
            </p>
            <button
              type="button"
              onClick={() => setShowSteps((prev) => !prev)}
              aria-expanded={showSteps}
              aria-label="Ver explicação passo a passo da análise"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-semibold text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <span>{showSteps ? 'Ocultar explicação passo a passo' : 'Ver explicação passo a passo'}</span>
            </button>
          </div>

          {showSteps && (
            <div className="rounded-xl border border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-900 p-4 space-y-2">
              <h3 className="text-sm font-display font-bold text-slate-900 dark:text-slate-50">
                Explicação passo a passo
              </h3>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {analysis.stepByStep.map((step) => (
                  <li key={step} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      {/* Generators Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Random Password Generator */}
        <section
          aria-labelledby="gerador-pw-heading"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">
                <KeyRound className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="gerador-pw-heading"
                  className="text-lg font-display font-bold text-slate-900 dark:text-slate-50"
                >
                  2. Gerador de palavras-passe aleatórias
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Gera combinações aleatórias e imprevisíveis localmente no navegador.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                <label htmlFor="pw-length-range">Comprimento pretendido</label>
                <span className="font-mono tabular-nums text-sky-800 dark:text-sky-300">
                  {pwLength} caracteres
                </span>
              </div>
              <input
                id="pw-length-range"
                type="range"
                min={8}
                max={32}
                value={pwLength}
                onChange={(e) => setPwLength(Number(e.target.value))}
                className="w-full accent-sky-700 cursor-pointer"
              />
            </div>

            <fieldset
              aria-describedby={!hasSelectedCharSet ? 'pw-charset-error' : undefined}
              className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5"
            >
              <legend className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Tipos de caracteres
              </legend>
              <label className="flex items-center gap-2 min-h-[44px] lg:min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeUpper}
                  onChange={(e) => setIncludeUpper(e.target.checked)}
                  className="rounded accent-sky-700"
                />
                <span>Maiúsculas (A–Z)</span>
              </label>
              <label className="flex items-center gap-2 min-h-[44px] lg:min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeLower}
                  onChange={(e) => setIncludeLower(e.target.checked)}
                  className="rounded accent-sky-700"
                />
                <span>Minúsculas (a–z)</span>
              </label>
              <label className="flex items-center gap-2 min-h-[44px] lg:min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeDigits}
                  onChange={(e) => setIncludeDigits(e.target.checked)}
                  className="rounded accent-sky-700"
                />
                <span>Algarismos (2–9)</span>
              </label>
              <label className="flex items-center gap-2 min-h-[44px] lg:min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                  className="rounded accent-sky-700"
                />
                <span>Símbolos (!@#$...)</span>
              </label>
            </fieldset>

            {!hasSelectedCharSet && (
              <p
                id="pw-charset-error"
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 px-3 py-2.5 text-xs font-medium text-amber-950 dark:text-amber-100"
              >
                <AlertTriangle
                  className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Seleciona pelo menos um tipo de caracteres (maiúsculas, minúsculas, algarismos ou símbolos) para gerar uma palavra-passe.
                </span>
              </p>
            )}

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3.5 min-h-[54px] flex items-center justify-between gap-2">
              <span className="font-mono text-sm text-slate-900 dark:text-slate-100 break-all">
                {generatedPassword ||
                  (!hasSelectedCharSet
                    ? 'Seleciona pelo menos um conjunto de caracteres acima para gerar uma palavra-passe.'
                    : 'Prime «Gerar» para criar uma palavra-passe fictícia aleatória.')}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleGenerateRandomPassword}
              disabled={!hasSelectedCharSet}
              aria-label="Gerar palavra-passe aleatória"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-sky-700 dark:bg-sky-600 text-white text-sm font-semibold hover:bg-sky-800 dark:hover:bg-sky-500 disabled:opacity-45 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Gerar</span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyText(generatedPassword, 'password')}
              disabled={!generatedPassword}
              aria-label="Copiar palavra-passe gerada"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-45 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              {copiedTarget === 'password' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Copiada</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copiar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleClearGeneratedPassword}
              disabled={!generatedPassword}
              aria-label="Limpar palavra-passe gerada"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/60 hover:text-rose-800 dark:hover:text-rose-300 disabled:opacity-45 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Limpar</span>
            </button>
          </div>
        </section>

        {/* Passphrase Generator */}
        <section
          aria-labelledby="gerador-frase-heading"
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="gerador-frase-heading"
                  className="text-lg font-display font-bold text-slate-900 dark:text-slate-50"
                >
                  3. Gerador de frases-passe
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Combina palavras aleatórias de uma lista local em português de forma segura: fáceis de memorizar e longas.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <label htmlFor="phrase-words-range">Número de palavras</label>
                  <span className="font-mono tabular-nums text-emerald-800 dark:text-emerald-300">
                    {wordCount} palavras
                  </span>
                </div>
                <input
                  id="phrase-words-range"
                  type="range"
                  min={3}
                  max={6}
                  value={wordCount}
                  onChange={(e) => setWordCount(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="phrase-separator-select"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Separador
                </label>
                <select
                  id="phrase-separator-select"
                  value={separator}
                  onChange={(e) => setSeparator(e.target.value as '-' | '_' | ' ')}
                  className="w-full min-h-[44px] lg:min-h-[40px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-600"
                >
                  <option value="-">Hífen (-)</option>
                  <option value="_">Sublinhado (_)</option>
                  <option value=" ">Espaço ( )</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="flex items-center gap-2 min-h-[44px] lg:min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={capitalizeWords}
                  onChange={(e) => setCapitalizeWords(e.target.checked)}
                  className="rounded accent-emerald-700"
                />
                <span>Inicial maiúscula em cada palavra</span>
              </label>
              <label className="flex items-center gap-2 min-h-[44px] lg:min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={appendDigit}
                  onChange={(e) => setAppendDigit(e.target.checked)}
                  className="rounded accent-emerald-700"
                />
                <span>Juntar número aleatório no final</span>
              </label>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3.5 min-h-[54px] flex items-center justify-between gap-2">
              <span className="font-mono text-sm text-slate-900 dark:text-slate-100 break-all">
                {generatedPassphrase || 'Prime «Gerar» para sortear uma frase-passe aleatória.'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleGeneratePassphrase}
              aria-label="Gerar frase-passe aleatória"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 dark:bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-800 dark:hover:bg-emerald-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Gerar</span>
            </button>

            <button
              type="button"
              onClick={() => handleCopyText(generatedPassphrase, 'passphrase')}
              disabled={!generatedPassphrase}
              aria-label="Copiar frase-passe gerada"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-45 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              {copiedTarget === 'passphrase' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Copiada</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copiar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleClearGeneratedPassphrase}
              disabled={!generatedPassphrase}
              aria-label="Limpar frase-passe gerada"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/60 hover:text-rose-800 dark:hover:text-rose-300 disabled:opacity-45 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Limpar</span>
            </button>
          </div>
        </section>
      </div>

      {/* Password managers educational card */}
      <section
        aria-labelledby="gestores-heading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 space-y-4 shadow-xs"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">
            <Vault className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2
              id="gestores-heading"
              className="text-lg font-display font-bold text-slate-900 dark:text-slate-50"
            >
              Porque utilizar um gestor de palavras-passe?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              É impossível memorizar dezenas de palavras-passe longas e diferentes sem cair na tentação de as repetir. Um gestor de palavras-passe funciona como um cofre cifrado: tu memorizas apenas uma frase-passe principal muito robusta, e o gestor cria e guarda combinações únicas para cada serviço escolar e pessoal.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-1.5">
            <h3 className="text-sm font-display font-bold text-slate-900 dark:text-slate-50">
              KeePassXC (cofre local no computador)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Software livre que guarda as credenciais num ficheiro cifrado diretamente no teu computador ou numa pen protegida, sem depender de nuvem externa. Convém manter cópias de segurança seguras desse ficheiro.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-1.5">
            <h3 className="text-sm font-display font-bold text-slate-900 dark:text-slate-50">
              Bitwarden (sincronização cifrada)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Gestor de código aberto que cifra os dados antes de saírem do dispositivo e permite aceder ao mesmo cofre no computador da escola, no portátil e no telemóvel, ajudando ainda a preencher endereços legítimos.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
