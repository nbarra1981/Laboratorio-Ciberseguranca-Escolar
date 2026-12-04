import { useCallback, useEffect, useState } from 'react';
import { HelpModal } from './components/HelpModal';
import { LabHeader } from './components/LabHeader';
import { LabHub } from './components/LabHub';
import { getStationById } from './core/stationsRegistry';
import {
  applyThemeToDocument,
  getNextTheme,
  loadStoredTheme,
  saveStoredTheme,
  type ThemeMode,
} from './core/theme';
import type { StationId } from './core/types';
import {
  clearStoredRatings,
  loadStoredRatings,
  type StoredRatingsMap,
} from './stations/flashcards/logic/storage';

function getInitialStationId(): StationId | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return 'estacao-1-flashcards';
  }
  return null;
}

export default function App() {
  const [activeStationId, setActiveStationId] = useState<StationId | null>(
    getInitialStationId,
  );
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeMode>(() => loadStoredTheme());
  const [storedRatings, setStoredRatings] = useState<StoredRatingsMap>(() =>
    loadStoredRatings(),
  );

  useEffect(() => {
    applyThemeToDocument(theme);
    saveStoredTheme(theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => getNextTheme(prev));
  }, []);

  const refreshStoredRatings = useCallback(() => {
    setStoredRatings(loadStoredRatings());
  }, []);

  const handleClearHubProgress = useCallback(() => {
    clearStoredRatings();
    setStoredRatings({});
  }, []);

  const activeStation = getStationById(activeStationId);
  const StationComponent =
    activeStation?.status === 'active' ? activeStation.component : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <LabHeader
        activeStation={activeStation}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onBackToHub={() => setActiveStationId(null)}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-8">
        {StationComponent ? (
          <StationComponent
            onBackToHub={() => setActiveStationId(null)}
            onOpenHelp={() => setIsHelpOpen(true)}
            onProgressChange={refreshStoredRatings}
          />
        ) : (
          <LabHub
            hasSavedProgress={Object.keys(storedRatings).length > 0}
            onSelectStation={(id) => setActiveStationId(id)}
            onClearProgress={handleClearHubProgress}
          />
        )}
      </main>

      <footer
        aria-label="Créditos do Laboratório de Cibersegurança"
        className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors"
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-2 text-xs text-slate-600 dark:text-slate-400 text-center sm:text-left">
          <span>
            Imaginado por:{' '}
            <a
              href="https://nelsonbarra.pt/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visitar a página pessoal de Nelson Garcia Barra (abre num novo separador)"
              className="inline-flex items-center min-h-[44px] lg:min-h-0 px-1 lg:px-0 font-bold text-slate-900 dark:text-slate-100 hover:text-sky-700 dark:hover:text-sky-400 underline-offset-4 hover:underline transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-xs"
            >
              Nelson Garcia Barra
            </a>
          </span>
          <span className="sm:text-right">
            Gerado por:{' '}
            <a
              href="https://aistudio.google.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir a plataforma Google AI Studio (abre num novo separador)"
              className="inline-flex items-center min-h-[44px] lg:min-h-0 px-1 lg:px-0 font-bold text-slate-900 dark:text-slate-100 hover:text-sky-700 dark:hover:text-sky-400 underline-offset-4 hover:underline transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-xs"
            >
              Google AI Studio
            </a>
          </span>
        </div>
      </footer>

      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}
