import React, { useState, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import ToomreChart from './components/ToomreChart';
import InfoPanel from './components/InfoPanel';
import { fetchStellarData } from './services/geminiService';
import { StarData, DataStatus } from './types';
import { CloudArrowDownIcon, ArrowPathIcon } from '@heroicons/react/24/solid';

const App: React.FC = () => {
  const [localStars, setLocalStars] = useState<StarData[]>([]);
  const [pleiadesStars, setPleiadesStars] = useState<StarData[]>([]);
  const [nyxStars, setNyxStars] = useState<StarData[]>([]);
  const [omegaStars, setOmegaStars] = useState<StarData[]>([]);
  const [haloStars, setHaloStars] = useState<StarData[]>([]);
  const [cygnusStars, setCygnusStars] = useState<StarData[]>([]);
  const [aurigaStars, setAurigaStars] = useState<StarData[]>([]);
  const [radcliffeStars, setRadcliffeStars] = useState<StarData[]>([]);
  const [cygnusRiftStars, setCygnusRiftStars] = useState<StarData[]>([]);
  const [namedStars, setNamedStars] = useState<StarData[]>([]);
  
  const [status, setStatus] = useState<DataStatus>(DataStatus.IDLE);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // UI State: Zoom Level
  const [viewMode, setViewMode] = useState<'galactic' | 'disk' | 'solar'>('galactic');

  const handleFetchData = useCallback(async () => {
    setStatus(DataStatus.LOADING);
    setErrorMsg(null);
    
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
      // This also provides nice visual feedback as data populates
      // Increased delay to 1000ms to allow model to cool down and prevent 503 Overloaded errors
      
      const local = await fetchStellarData('local');
      setLocalStars(local);
      await new Promise(r => setTimeout(r, 1000)); 

      const pleiades = await fetchStellarData('pleiades');
      setPleiadesStars(pleiades);
      await new Promise(r => setTimeout(r, 1000));

      const nyx = await fetchStellarData('nyx');
      setNyxStars(nyx);
      await new Promise(r => setTimeout(r, 1000));

      const omega = await fetchStellarData('omega_centauri');
      setOmegaStars(omega);
      await new Promise(r => setTimeout(r, 1000));

      const halo = await fetchStellarData('halo_streams');
      setHaloStars(halo);
      await new Promise(r => setTimeout(r, 1000));

      const cygnus = await fetchStellarData('cygnus');
      setCygnusStars(cygnus);
      await new Promise(r => setTimeout(r, 1000));

      const auriga = await fetchStellarData('auriga');
      setAurigaStars(auriga);
      await new Promise(r => setTimeout(r, 1000));

      const radcliffe = await fetchStellarData('radcliffe');
      setRadcliffeStars(radcliffe);
      await new Promise(r => setTimeout(r, 1000));

      const rift = await fetchStellarData('cygnus_rift');
      setCygnusRiftStars(rift);
      await new Promise(r => setTimeout(r, 1000));

      const named = await fetchStellarData('named_stars');
      setNamedStars(named);

      setStatus(DataStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Failed to fetch data from Gemini.");
      setStatus(DataStatus.ERROR);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
              Galactic Kinematics
            </h1>
            <p className="text-slate-400 mt-2">
              Toomre Diagram Visualization: V vs √(U² + W²)
            </p>
          </div>
          
          <div className="mt-4 md:mt-0 flex flex-col items-end gap-3">
            <button
              onClick={handleFetchData}
              disabled={status === DataStatus.LOADING}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg
                ${status === DataStatus.LOADING 
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-indigo-500/30'
                }`}
            >
              {status === DataStatus.LOADING ? (
                <>
                  <ArrowPathIcon className="w-5 h-5 animate-spin" />
                  Generating Data...
                </>
              ) : (
                <>
                  <CloudArrowDownIcon className="w-5 h-5" />
                  {status === DataStatus.SUCCESS ? 'Regenerate Data' : 'Generate & Plot Data'}
                </>
              )}
            </button>
          </div>
        </header>

        {/* Zoom Controls Bar */}
        {(status === DataStatus.SUCCESS || status === DataStatus.LOADING) && (
          <div className="flex justify-center md:justify-end">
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
        )}

        {/* Error Message */}
        {status === DataStatus.ERROR && (
          <div className="bg-red-900/50 border border-red-500/50 text-red-200 p-4 rounded-lg">
            <strong>Error:</strong> {errorMsg}
          </div>
        )}

        {/* Main Chart Area */}
        <main className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Chart Container - Spans full width */}
          <div className="lg:col-span-4 space-y-4">
            {status === DataStatus.IDLE ? (
              <div className="h-[600px] flex flex-col items-center justify-center bg-slate-900/50 rounded-xl border-2 border-dashed border-slate-800 text-slate-500">
                <CloudArrowDownIcon className="w-16 h-16 mb-4 opacity-50" />
                <p className="text-lg">Waiting for data...</p>
                <p className="text-sm">Click "Generate & Plot Data" to simulate star clusters using Gemini AI.</p>
              </div>
            ) : (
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
            )}
            
            <InfoPanel />
          </div>
        </main>

        <footer className="text-center text-slate-600 text-xs py-8">
           Powered by Gemini 2.0 Flash • Built with React & Recharts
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
