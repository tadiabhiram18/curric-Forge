
import React, { useEffect, useState } from 'react';

interface IntroSplashProps {
  onFinish: () => void;
}

const IntroSplash: React.FC<IntroSplashProps> = ({ onFinish }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onFinish, 1000); // Allow time for fade-out animation
    }, 3500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  if (!visible) return (
    <div className="fixed inset-0 z-[100] bg-[#fdfdff] transition-opacity duration-1000 opacity-0 pointer-events-none" />
  );

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900 flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Light */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 blur-[150px] rounded-full animate-pulse"></div>
      </div>
      
      <div className="relative z-10 text-center px-6">
        {/* Animated Logo Mark */}
        <div className="mb-6 flex justify-center animate-[zoomIn_1.5s_ease-out_forwards]">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl md:rounded-3xl flex items-center justify-center text-slate-900 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                <svg className="w-8 h-8 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            </div>
        </div>

        {/* Zooming Brand Name */}
        <h1 className="text-4xl md:text-8xl font-orbitron font-bold tracking-tighter text-white animate-[netflix_3s_cubic-bezier(0.16,1,0.3,1)_forwards]">
            CURRICU<span className="text-indigo-400">FORGE</span>
        </h1>
        
        <div className="mt-8 flex justify-center">
            <div className="w-32 md:w-48 h-[2px] bg-slate-800 rounded-full relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-indigo-500 animate-[loading_3s_ease-in-out_forwards]"></div>
            </div>
        </div>
      </div>

      <style>{`
        @keyframes zoomIn {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes netflix {
          0% { transform: scale(0.9); opacity: 0; filter: blur(10px); }
          20% { opacity: 1; filter: blur(0); }
          100% { transform: scale(1.1); opacity: 1; letter-spacing: 0.1em; }
        }
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default IntroSplash;
