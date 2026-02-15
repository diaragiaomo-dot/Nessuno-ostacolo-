
import React from 'react';
import { AccessibilitySettings } from '../types';
import { DownloadCloud } from 'lucide-react';

interface Props {
  settings: AccessibilitySettings;
  setSettings: (s: AccessibilitySettings) => void;
  onBackup?: () => void;
}

const AccessibilityMenu: React.FC<Props> = ({ settings, setSettings, onBackup }) => {
  return (
    <div className="fixed bottom-28 left-8 z-50 flex flex-col gap-2">
      <div className="bg-white p-5 rounded-[2rem] shadow-2xl border border-slate-200 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300 min-w-[240px]">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Accessibilità</h3>
        
        <button 
          onClick={() => setSettings({ ...settings, highContrast: !settings.highContrast })}
          className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
            settings.highContrast 
              ? 'bg-black text-white' 
              : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
          }`}
        >
          <span>Alto Contrasto</span>
          <div className={`w-8 h-4 rounded-full relative transition-colors ${settings.highContrast ? 'bg-indigo-500' : 'bg-slate-300'}`}>
             <div className={`absolute top-1 w-2 h-2 rounded-full bg-white transition-all ${settings.highContrast ? 'left-5' : 'left-1'}`}></div>
          </div>
        </button>

        <button 
          onClick={() => setSettings({ ...settings, fontSize: settings.fontSize === 'normal' ? 'large' : 'normal' })}
          className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
            settings.fontSize === 'large' 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
              : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
          }`}
        >
          <span>Testo Ingrandito</span>
          <span className="text-xs font-black uppercase tracking-tighter">
            {settings.fontSize === 'large' ? 'ON' : 'OFF'}
          </span>
        </button>

        {onBackup && (
          <div className="pt-2 border-t border-slate-100">
             <button 
              onClick={onBackup}
              className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-50 text-indigo-700 rounded-2xl text-sm font-black hover:bg-indigo-100 transition-all"
            >
              <DownloadCloud size={16} />
              Esporta Dati Sito
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccessibilityMenu;
