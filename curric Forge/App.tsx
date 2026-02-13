
import React, { useState, useEffect } from 'react';
import { UserPreferences, Curriculum, UserState, Course } from './types';
import { generateCurriculum } from './services/geminiService';
import CurriculumForm from './components/CurriculumForm';
import ResultView from './components/ResultView';
import AuthPage from './components/AuthPage';
import CourseDeepDive from './components/CourseDeepDive';
import IntroSplash from './components/IntroSplash';

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [state, setState] = useState<UserState>(() => {
    const saved = localStorage.getItem('curricuforge_state_v6');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Corrupt state reset.");
      }
    }
    return {
      isLoggedIn: false,
      user: null,
      activeCurriculum: null,
      progress: {},
      points: 0,
      completedTasks: []
    };
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'form' | 'curriculum' | 'course'>('form');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);

  useEffect(() => {
    localStorage.setItem('curricuforge_state_v6', JSON.stringify(state));
  }, [state]);

  const handleLogin = (name: string, email: string) => {
    setState(prev => ({ ...prev, isLoggedIn: true, user: { name, email } }));
  };

  const handleGenerate = async (prefs: UserPreferences) => {
    setLoading(true);
    setError(null);
    
    try {
      console.log("Initiating Forge for:", prefs.skill);
      const data = await generateCurriculum(prefs);
      
      if (!data || !data.semesters || data.semesters.length === 0) {
        console.error("Malformed Data Received:", data);
        throw new Error("Academic structure verification failed. The Forge produced an incomplete path.");
      }

      setState(prev => ({ 
        ...prev, 
        activeCurriculum: data, 
        progress: {}, 
        points: 0, 
        completedTasks: [] 
      }));
      setCurrentView('curriculum');
    } catch (err: any) {
      console.error("Forge Failure Trace:", err);
      setError(err.message || 'The Forge is temporarily overloaded. Try a more specific skill or reduce modules.');
    } finally {
      setLoading(false);
    }
  };

  const handleTaskToggle = (taskId: string, taskPoints: number) => {
    setState(prev => {
      const isCompleted = prev.completedTasks.includes(taskId);
      if (isCompleted) return prev; 
      return {
        ...prev,
        completedTasks: [...prev.completedTasks, taskId],
        points: prev.points + taskPoints
      };
    });
  };

  const handleLogout = () => {
    setState({ isLoggedIn: false, user: null, activeCurriculum: null, progress: {}, points: 0, completedTasks: [] });
    setCurrentView('form');
  };

  if (showIntro) return <IntroSplash onFinish={() => setShowIntro(false)} />;
  if (!state.isLoggedIn) return <AuthPage onLogin={handleLogin} />;

  return (
    <div className="min-h-screen pb-12 bg-[#fdfdff] fade-in">
      <nav className="p-4 md:p-6 lg:px-12 flex justify-between items-center bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-100">
        <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={() => setCurrentView('form')}>
          <div className="w-8 h-8 md:w-10 md:h-10 bg-slate-900 rounded-lg md:rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/10">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <span className="font-orbitron font-bold text-lg md:text-xl lg:text-2xl text-slate-900 tracking-tight">CurricuForge</span>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[8px] font-black text-indigo-500 uppercase tracking-widest">Global Rank</span>
            <span className="text-sm md:text-xl font-orbitron font-bold text-slate-900 leading-none">{state.points} XP</span>
          </div>
          <div className="group relative">
            <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center text-slate-900 font-bold text-sm shadow-sm cursor-pointer hover:border-indigo-500 transition-all">
              {state.user?.name[0].toUpperCase()}
            </div>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all transform scale-95 group-hover:scale-100 origin-top-right p-2">
               <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl text-xs font-black transition-colors flex items-center gap-2">
                 TERMINATE SESSION
               </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="px-4 md:px-12 pt-8 md:pt-16 max-w-7xl mx-auto">
        {currentView === 'form' && (
          <div className="space-y-12 md:space-y-16">
            <div className="text-center space-y-4 md:space-y-6 max-w-5xl mx-auto fade-in">
              <h1 className="text-3xl sm:text-5xl md:text-8xl font-orbitron font-bold text-slate-900 tracking-tighter leading-tight md:leading-[1]">
                MASTER THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-900">UNCERTAIN.</span>
              </h1>
              <p className="text-slate-500 text-sm md:text-xl font-medium max-w-2xl mx-auto px-4">
                Deploying advanced AI to map linear mastery paths for high-growth industries. Proctored evaluation. Zero logical gaps.
              </p>
              {state.activeCurriculum && (
                <button onClick={() => setCurrentView('curriculum')} className="inline-flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-2xl font-orbitron font-bold text-xs shadow-xl hover:bg-slate-900 transition-all hover:-translate-y-1">
                  RESUME MASTERY CHAIN
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </button>
              )}
            </div>
            <CurriculumForm onGenerate={handleGenerate} isLoading={loading} />
          </div>
        )}

        {currentView === 'curriculum' && state.activeCurriculum && (
          <ResultView 
            curriculum={state.activeCurriculum} 
            points={state.points}
            completedTasks={state.completedTasks}
            onCourseClick={(c) => { setActiveCourse(c); setCurrentView('course'); }} 
          />
        )}

        {currentView === 'course' && activeCourse && state.activeCurriculum && (
          <CourseDeepDive 
            course={activeCourse}
            startDate={state.activeCurriculum.generated_at}
            completedTasks={state.completedTasks}
            onTaskToggle={handleTaskToggle}
            onBack={() => setCurrentView('curriculum')}
          />
        )}

        {error && (
          <div className="mt-8 md:mt-12 p-8 bg-red-50 border border-red-200 text-red-700 rounded-3xl text-center max-w-lg mx-auto shadow-sm fade-in">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <p className="font-orbitron font-bold text-sm uppercase tracking-widest mb-2">Neural Calibration Fault</p>
            <p className="text-xs font-medium opacity-80 leading-relaxed">{error}</p>
            <button onClick={() => { setError(null); setLoading(false); }} className="mt-6 px-6 py-2 bg-red-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-colors">Dismiss Error</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
