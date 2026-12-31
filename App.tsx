import React, { useState, useCallback, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import ToomreChart from './components/ToomreChart';
import InfoPanel from './components/InfoPanel';
import { fetchStellarData } from './services/geminiService';
import {
  STARTER_LOCAL_STARS,
  STARTER_PLEIADES_STARS,
  STARTER_NYX_STARS,
  STARTER_OMEGA_STARS,
  STARTER_NAMED_STARS,
} from './services/starterData';
import { StarData, DataStatus } from './types';
import { CloudArrowDownIcon, ArrowPathIcon } from '@heroicons/react/24/solid';

const API_KEY_STORAGE_KEY = 'toomre_gemini_api_key';

const App: React.FC = () => {
  const [localStars, setLocalStars] = useState<StarData[]>(STARTER_LOCAL_STARS);
  const [pleiadesStars, setPleiadesStars] = useState<StarData[]>(STARTER_PLEIADES_STARS);
  const [nyxStars, setNyxStars] = useState<StarData[]>(STARTER_NYX_STARS);
  const [omegaStars, setOmegaStars] = useState<StarData[]>(STARTER_OMEGA_STARS);
  const [haloStars, setHaloStars] = useState<StarData[]>([]);
  const [cygnusStars, setCygnusStars] = useState<StarData[]>([]);
  const [aurigaStars, setAurigaStars] = useState<StarData[]>([]);
  const [radcliffeStars, setRadcliffeStars] = useState<StarData[]>([]);
  const [cygnusRiftStars, setCygnusRiftStars] = useState<StarData[]>([]);
  const [namedStars, setNamedStars] = useState<StarData[]>(STARTER_NAMED_STARS);

  const [usingStarterData, setUsingStarterData] = useState<boolean>(true);
  const [status, setStatus] = useState<DataStatus>(DataStatus.SUCCESS);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // BYOK: stored only in this browser's localStorage
  const [apiKey, setApiKey] = useState<string>(() => {
    try {
      return localStorage.getItem(API_KEY_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [showKey, setShowKey] = useState<boolean>(false);

  useEffect(() => {
    try {
      if (apiKey.trim()) {
        localStorage.setItem(API_KEY_STORAGE_KEY, apiKey.trim());
      } else {
        localStorage.removeItem(API_KEY_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [apiKey]);

  // UI State: Zoom Level
  const [viewMode, setViewMode] = useState<'galactic' | 'disk' | 'solar'>('galactic');

  const handleResetStarter = useCallback(() => {
    setLocalStars(STARTER_LOCAL_STARS);
    setPleiadesStars(STARTER_PLEIADES_STARS);
    setNyxStars(STARTER_NYX_STARS);
    setOmegaStars(STARTER_OMEGA_STARS);
    setHaloStars([]);
    setCygnusStars([]);
    setAurigaStars([]);
    setRadcliffeStars([]);
    setCygnusRiftStars([]);
    setNamedStars(STARTER_NAMED_STARS);
    setUsingStarterData(true);
    setErrorMsg(null);
    setStatus(DataStatus.SUCCESS);
  }, []);

  const handleFetchData = useCallback(async () => {
    const trimmedKey = apiKey.trim();
    if (!trimmedKey && !process.env.API_KEY) {
      setErrorMsg('Enter your Gemini API key above to fetch live datasets (stored only in your browser).');
      setStatus(DataStatus.ERROR);
      return;
    }

    setStatus(DataStatus.LOADING);
    setErrorMsg(null);
    setUsingStarterData(false);

    // Reset data for a clean incremental load
    setLocalStars([]);
    setPleiadesStars([]);
    setNyxStars([]);
    setOmegaStars([]);
    setHaloStars([]);
    setCygnusStars([]);
    setAurigaStars([]);
    setRadcliffeStars([]);
    setCygnusRiftStars([]);
    setNamedStars([]);

    try {
      // Sequential fetching to avoid API Rate Limiting (429 Errors)
      const local = await fetchStellarData('local', trimmedKey);
      setLocalStars(local);
      await new Promise(r => setTimeout(r, 1000));

      const pleiades = await fetchStellarData('pleiades', trimmedKey);
      setPleiadesStars(pleiades);
      await new Promise(r => setTimeout(r, 1000));

      const nyx = await fetchStellarData('nyx', trimmedKey);
      setNyxStars(nyx);
      await new Promise(r => setTimeout(r, 1000));

      const omega = await fetchStellarData('omega_centauri', trimmedKey);
      setOmegaStars(omega);
      await new Promise(r => setTimeout(r, 1000));

      const halo = await fetchStellarData('halo_streams', trimmedKey);
      setHaloStars(halo);
      await new Promise(r => setTimeout(r, 1000));

      const cygnus = await fetchStellarData('cygnus', trimmedKey);
      setCygnusStars(cygnus);
      await new Promise(r => setTimeout(r, 1000));

      const auriga = await fetchStellarData('auriga', trimmedKey);
      setAurigaStars(auriga);
      await new Promise(r => setTimeout(r, 1000));

      const radcliffe = await fetchStellarData('radcliffe', trimmedKey);
      setRadcliffeStars(radcliffe);
      await new Promise(r => setTimeout(r, 1000));

      const rift = await fetchStellarData('cygnus_rift', trimmedKey);
      setCygnusRiftStars(rift);
      await new Promise(r => setTimeout(r, 1000));

      const named = await fetchStellarData('named_stars', trimmedKey);
      setNamedStars(named);

      setStatus(DataStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to fetch data from Gemini.");
      setStatus(DataStatus.ERROR);
    }
  }, [apiKey]);

  const hasAnyData =
    localStars.length +
      pleiadesStars.length +
      nyxStars.length +
      omegaStars.length +
      haloStars.length +
      cygnusStars.length +
      aurigaStars.length +
      radcliffeStars.length +
      cygnusRiftStars.length +
      namedStars.length >
    0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
              Galactic Kinematics
            </h1>
            <p className="text-slate-400 mt-2">
              Toomre Diagram Visualization: V vs √(U² + W²)
            </p>
            {usingStarterData && (
              <p className="text-xs text-amber-300/90 mt-1">
                Showing built-in starter sample ({STARTER_NAMED_STARS.length} named stars + reference groups). Add your Gemini API key to load all 10 live datasets.
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
            {/* BYOK API Key Input */}
            <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 gap-2">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Gemini API key (BYOK)"
                aria-label="Gemini API key"
                autoComplete="off"
                className="bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none w-48"
              />
              <button
                type="button"
                onClick={() => setShowKey((s) => !s)}
                className="text-xs text-slate-400 hover:text-slate-200 px-1"
              >
                {showKey ? 'Hide' : 'Show'}
              </button>
              {apiKey && (
                <button
                  type="button"
                  onClick={() => setApiKey('')}
                  className="text-xs text-slate-500 hover:text-red-300 px-1"
                  title="Clear saved key"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              onClick={handleFetchData}
              disabled={status === DataStatus.LOADING}
              className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-semibold transition-all shadow-lg whitespace-nowrap
                ${status === DataStatus.LOADING
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-indigo-500/30'
                }`}
            >
              {status === DataStatus.LOADING ? (
                <>
                  <ArrowPathIcon className="w-5 h-5 animate-spin" />
                  Fetching Data...
                </>
              ) : (
                <>
                  <CloudArrowDownIcon className="w-5 h-5" />
                  Fetch Live Data
                </>
              )}
            </button>
          </div>
        </header>

        {/* Zoom Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            Keys stay strictly in your browser (`localStorage`) and are sent only to Google&apos;s Gemini API.
            {!usingStarterData && (
              <button
                type="button"
                onClick={handleResetStarter}
                className="ml-3 text-indigo-400 hover:text-indigo-300 underline"
              >
                Restore starter sample
              </button>
            )}
          </div>
          <div className="bg-slate-900 p-1 rounded-lg border border-slate-800 inline-flex">
            <button
              onClick={() => setViewMode('galactic')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'galactic' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Galactic Scale
            </button>
            <button
              onClick={() => setViewMode('disk')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'disk' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Disk View
            </button>
            <button
              onClick={() => setViewMode('solar')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'solar' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Solar Zoom
            </button>
          </div>
        </div>

        {/* Error Message */}
        {status === DataStatus.ERROR && (
          <div className="bg-red-900/50 border border-red-500/50 text-red-200 p-4 rounded-lg flex items-center justify-between gap-4">
            <div>
              <strong>Error:</strong> {errorMsg}
            </div>
            {!hasAnyData && (
              <button
                type="button"
                onClick={handleResetStarter}
                className="text-xs px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 whitespace-nowrap"
              >
                Show starter sample
              </button>
            )}
          </div>
        )}

        {/* Main Chart Area */}
        <main className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Chart Container - Spans full width */}
          <div className="lg:col-span-4 space-y-4">
            {hasAnyData || status === DataStatus.LOADING ? (
              <div className="relative animate-in fade-in duration-700">
                <ToomreChart
                  localStars={localStars}
                  pleiadesStars={pleiadesStars}
                  nyxStars={nyxStars}
                  omegaStars={omegaStars}
                  haloStreamStars={haloStars}
                  cygnusStars={cygnusStars}
                  aurigaStars={aurigaStars}
                  radcliffeStars={radcliffeStars}
                  cygnusRiftStars={cygnusRiftStars}
                  namedStars={namedStars}
                  viewMode={viewMode}
                />
              </div>
            ) : (
              <div className="h-[600px] flex flex-col items-center justify-center bg-slate-900/50 rounded-xl border-2 border-dashed border-slate-800 text-slate-500">
                <CloudArrowDownIcon className="w-16 h-16 mb-4 opacity-50" />
                <p className="text-lg">Waiting for data...</p>
                <p className="text-sm">Enter a Gemini API key and click "Fetch Live Data", or restore the starter sample.</p>
              </div>
            )}

            <InfoPanel />
          </div>
        </main>

        <footer className="text-center text-slate-600 text-xs py-8">
           Built with React &amp; Recharts • Optional live data via Gemini API (BYOK)
        </footer>
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export default App;
