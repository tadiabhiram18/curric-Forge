import React, { useState, useEffect } from 'react';
import { UserPreferences } from '../types';

interface FormProps {
  onGenerate: (prefs: UserPreferences) => void;
  isLoading: boolean;
}

const CurriculumForm: React.FC<FormProps> = ({ onGenerate, isLoading }) => {
  const [loadingPhase, setLoadingPhase] = useState(0);
  const phases = ["ANALYZING COMPLEXITY...", "FORGING MODULES...", "CALIBRATING DURATION...", "MAPPING BLOOM'S..."];

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingPhase(prev => (prev + 1) % phases.length);
      }, 2500);
    } else {
      setLoadingPhase(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const [prefs, setPrefs] = useState<UserPreferences>({
    skill: '',
    educationLevel: 'Undergraduate',
    semesters: 1,
    weeklyHours: 15,
    industryFocus: 'Software Engineering',
    email: '',
    name: '',
    durationMode: 'ai',
    manualDays: 30
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(prefs);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPrefs(prev => ({
      ...prev,
      [name]: (name === 'semesters' || name === 'weeklyHours' || name === 'manualDays') ? parseInt(value) || 0 : value
    }));
  };

  const inputClasses = "w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3 md:px-6 md:py-4 text-sm md:text-base text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all placeholder:text-slate-400 font-medium";
  const labelClasses = "text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2 mb-1.5 block";

  return (
    <form onSubmit={handleSubmit} className="glass p-6 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border border-white w-full max-w-4xl mx-auto space-y-8 md:space-y-10 fade-in shadow-2xl bg-white/60">
      <div className="space-y-6">
        <div className="flex items-center gap-3 md:gap-4 border-b border-slate-100 pb-4">
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">1</div>
          <h3 className="text-xs md:text-sm font-orbitron font-bold text-slate-900 uppercase tracking-widest">Academic Parameters</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="space-y-1">
            <label className={labelClasses}>Primary Subject</label>
            <input required type="text" name="skill" value={prefs.skill} onChange={handleChange} placeholder="e.g. Python, UI Design" className={inputClasses} />
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Academic Tier</label>
            <select name="educationLevel" value={prefs.educationLevel} onChange={handleChange} className={inputClasses + " appearance-none cursor-pointer"}>
              <option value="Vocational">Vocational</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Professional Certification">Professional Certification</option>
            </select>
          </div>
          
          <div className="md:col-span-2 space-y-4 p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
            <label className={labelClasses}>Duration Strategy</label>
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                type="button"
                onClick={() => setPrefs(p => ({...p, durationMode: 'ai'}))}
                className={`flex-1 py-4 px-6 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-3 border ${prefs.durationMode === 'ai' ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-500/20' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                AI OPTIMIZED
              </button>
              <button 
                type="button"
                onClick={() => setPrefs(p => ({...p, durationMode: 'manual'}))}
                className={`flex-1 py-4 px-6 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-3 border ${prefs.durationMode === 'manual' ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-500/20' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                MANUAL SPRINT
              </button>
            </div>
            
            {prefs.durationMode === 'manual' && (
              <div className="pt-4 animate-in">
                <label className={labelClasses}>Target Completion (Days)</label>
                <div className="relative">
                   <input 
                    type="number" 
                    name="manualDays" 
                    min="1" 
                    max="365" 
                    value={prefs.manualDays} 
                    onChange={handleChange} 
                    className={inputClasses}
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">DAYS</div>
                </div>
              </div>
            )}
            
            <p className="text-[10px] text-slate-400 italic px-2">
              {prefs.durationMode === 'ai' 
                ? "* The Neural Engine will analyze subject complexity to suggest a mastery timeline." 
                : "* The AI will compress the core curriculum to fit your specific deadline."}
            </p>
          </div>

          <div className="space-y-1">
            <label className={labelClasses}>Program Modules (Semesters)</label>
            <input required type="number" name="semesters" min="1" max="8" value={prefs.semesters} onChange={handleChange} className={inputClasses} />
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Weekly Velocity (Hours)</label>
            <input required type="number" name="weeklyHours" min="1" max="100" value={prefs.weeklyHours} onChange={handleChange} className={inputClasses} />
          </div>
        </div>
      </div>

      <div className="space-y-6 pt-6">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
          <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-xs">2</div>
          <h3 className="text-sm font-orbitron font-bold text-slate-900 uppercase tracking-widest">Industry Context</h3>
        </div>
        <div className="space-y-1">
          <label className={labelClasses}>Professional Focus Area</label>
          <input required type="text" name="industryFocus" value={prefs.industryFocus} onChange={handleChange} placeholder="e.g. Fintech, Creative Arts, MedTech" className={inputClasses} />
        </div>
      </div>

      <button 
        disabled={isLoading}
        className={`w-full py-6 md:py-8 rounded-[1.5rem] md:rounded-[2rem] font-orbitron font-bold text-sm md:text-lg tracking-widest transition-all relative overflow-hidden shadow-2xl ${isLoading ? 'bg-indigo-600 text-white cursor-wait' : 'bg-slate-900 text-white hover:bg-indigo-600 active:scale-[0.98]'}`}
      >
        {isLoading ? (
          <div className="flex flex-col items-center gap-2">
            <span className="animate-pulse">{phases[loadingPhase]}</span>
            <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white animate-[loading_2s_infinite]"></div>
            </div>
          </div>
        ) : (
          <span className="flex items-center justify-center gap-4">
            FORGE ACADEMIC PATHWAY
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </span>
        )}
      </button>
      
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </form>
  );
};

export default CurriculumForm;