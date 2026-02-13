
import React, { useState } from 'react';

interface AuthProps {
  onLogin: (name: string, email: string) => void;
}

const AuthPage: React.FC<AuthProps> = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && (isSignUp ? formData.name : true)) {
      onLogin(formData.name || formData.email.split('@')[0], formData.email);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 bg-[#fdfdff]">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100">
        
        {/* Visual/Marketing Side */}
        <div className="hidden lg:flex flex-col justify-between p-16 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 blur-[120px] rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full -ml-20 -mb-20"></div>
          
          <div className="relative z-10">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-xl mb-8">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h1 className="text-4xl xl:text-6xl font-orbitron font-bold tracking-tight mb-6 leading-tight">
              Curricu<span className="text-indigo-400">Forge</span>
            </h1>
            <p className="text-slate-400 text-xl font-medium max-w-sm">
              The world's first AI architect that builds paths from <span className="text-white">absolute zero</span> to <span className="text-white">industry hero</span>.
            </p>
          </div>

          <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1,2,3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-400 font-semibold">
                Trusted by <span className="text-white">15,000+</span> proactive learners
              </p>
            </div>
            <div className="flex gap-10">
              <div>
                <p className="text-2xl font-bold">98%</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-black">Success Rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold">2.4M</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-black">Courses Forged</p>
              </div>
            </div>
          </div>
        </div>

        {/* Auth Form Side */}
        <div className="p-6 md:p-12 lg:p-16 flex flex-col justify-center bg-white">
          <div className="mb-6 md:mb-10">
             {/* Small screen app title if side is hidden */}
            <div className="lg:hidden flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                </div>
                <h1 className="text-xl font-orbitron font-bold tracking-tight text-slate-900">
                    CurricuForge
                </h1>
            </div>
            <h2 className="text-2xl md:text-4xl font-orbitron font-bold text-slate-900 mb-2">
              {isSignUp ? 'Start Journey' : 'Welcome Back'}
            </h2>
            <p className="text-slate-500 text-sm md:text-base font-medium">
              {isSignUp ? 'Create your account to track progress and master skills.' : 'Sign in to resume your zero-to-hero path.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            {isSignUp && (
              <div className="space-y-1">
                <label className="text-[9px] md:text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="Alex Rivera"
                  className="w-full bg-slate-50 border border-slate-100 rounded-[1.25rem] px-5 py-3 md:px-6 md:py-4 text-sm md:text-base text-slate-900 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all outline-none font-medium"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            )}
            <div className="space-y-1">
              <label className="text-[9px] md:text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Email Address</label>
              <input 
                required
                type="email" 
                placeholder="alex@forge.ai"
                className="w-full bg-slate-50 border border-slate-100 rounded-[1.25rem] px-5 py-3 md:px-6 md:py-4 text-sm md:text-base text-slate-900 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all outline-none font-medium"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            {isSignUp && (
              <div className="space-y-1">
                <label className="text-[9px] md:text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-slate-50 border border-slate-100 rounded-[1.25rem] px-5 py-3 md:px-6 md:py-4 text-sm md:text-base text-slate-900 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all outline-none font-medium"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            )}
            <div className="space-y-1">
              <label className="text-[9px] md:text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Password</label>
              <input 
                required
                type="password" 
                placeholder="••••••••••••"
                className="w-full bg-slate-50 border border-slate-100 rounded-[1.25rem] px-5 py-3 md:px-6 md:py-4 text-sm md:text-base text-slate-900 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all outline-none font-medium"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <button className="w-full py-4 md:py-5 bg-slate-900 hover:bg-indigo-600 text-white font-orbitron font-bold rounded-[1.25rem] shadow-2xl shadow-indigo-500/20 transition-all active:scale-[0.98] mt-4 uppercase text-sm md:text-base">
              {isSignUp ? 'CREATE ACCOUNT' : 'SECURE SIGN IN'}
            </button>
          </form>

          <div className="relative py-6 md:py-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-[9px] md:text-[10px] uppercase font-black text-slate-400 tracking-[0.3em]"><span className="bg-white px-4">OR CONTINUE WITH</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <button className="flex items-center justify-center gap-2 md:gap-3 py-3 md:py-4 border border-slate-100 rounded-xl md:rounded-2xl hover:bg-slate-50 transition-all text-[10px] md:text-xs font-bold text-slate-600">
              <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.928 4.176-1.288 1.288-3.312 2.712-7.392 2.712-6.416 0-11.536-5.208-11.536-11.624s5.12-11.624 11.536-11.624c3.48 0 6.12 1.368 8.112 3.336l2.328-2.328c-2.736-2.616-6.336-4.608-10.44-4.608-8.28 0-15 6.72-15 15s6.72 15 15 15c4.464 0 7.84-1.464 10.44-4.176 2.688-2.688 3.528-6.48 3.528-9.456 0-.888-.072-1.728-.216-2.52h-13.752z"/></svg>
              GOOGLE
            </button>
            <button className="flex items-center justify-center gap-2 md:gap-3 py-3 md:py-4 border border-slate-100 rounded-xl md:rounded-2xl hover:bg-slate-50 transition-all text-[10px] md:text-xs font-bold text-slate-600">
              <svg className="w-4 h-4 md:w-5 md:h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              FACEBOOK
            </button>
          </div>

          <p className="text-center mt-8 md:mt-10 text-xs md:text-sm text-slate-500 font-medium">
            {isSignUp ? 'Already created account?' : 'New to CurricuForge?'} 
            <button 
              onClick={() => setIsSignUp(!isSignUp)}
              className="ml-2 text-indigo-600 font-bold hover:underline"
            >
              {isSignUp ? 'Sign In Instead' : 'Create Account'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
