
import React, { useState } from 'react';
import { Course, Task, Resource } from '../types';
import { verifyTaskSubmission } from '../services/geminiService';

interface DeepDiveProps {
  course: Course;
  startDate: string;
  completedTasks: string[];
  onTaskToggle: (taskId: string, points: number) => void;
  onBack: () => void;
}

const ResourceIcon = ({ type }: { type: Resource['type'] }) => {
  switch (type) {
    case 'youtube':
      return (
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      );
    case 'documentation':
      return (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253" />
        </svg>
      );
    case 'article':
      return (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 4v4h4" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 12h10M7 16h10" />
        </svg>
      );
  }
};

const CourseDeepDive: React.FC<DeepDiveProps> = ({ course, startDate, completedTasks, onTaskToggle, onBack }) => {
  const [activeTask, setActiveTask] = useState<string | null>(null);
  const [submissionText, setSubmissionText] = useState("");
  const [evaluating, setEvaluating] = useState<string | null>(null);
  const [taskFeedback, setTaskFeedback] = useState<Record<string, {score: number, feedback: string, passed: boolean}>>({});

  const handleTaskSubmit = async (task: Task) => {
    if (submissionText.trim().length < 15) return;
    
    setEvaluating(task.id);
    try {
      const result = await verifyTaskSubmission(task, submissionText);
      setTaskFeedback(prev => ({ ...prev, [task.id]: result }));
      
      if (result.passed && !completedTasks.includes(task.id)) {
        onTaskToggle(task.id, task.points);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setEvaluating(null);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 pb-24 fade-in px-4">
      <div className="flex justify-between items-center bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white sticky top-24 z-10 shadow-sm">
        <button onClick={onBack} className="text-indigo-600 font-bold text-xs flex items-center gap-2 hover:-translate-x-1 transition-all">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          RETURN TO SYLLABUS
        </button>
        <div className="text-[10px] font-black uppercase text-slate-400">Course Code: CF-{course.id.slice(0,4)}</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          <div className="glass p-8 md:p-12 rounded-[2.5rem] bg-white border-white shadow-xl">
            <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-slate-900 mb-8">{course.course_name}</h2>
            
            <section className="space-y-6 mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
                <h3 className="text-xl font-orbitron font-bold text-slate-900">Mastery Chain</h3>
              </div>
              <div className="space-y-6">
                {course.topics.sort((a,b) => a.order - b.order).map((topic, i) => (
                  <div key={i} className="group p-6 bg-slate-50 border border-slate-100 rounded-[2rem] hover:bg-white hover:shadow-lg transition-all border-l-4 border-l-transparent hover:border-l-indigo-500">
                    <div className="flex gap-6 mb-4">
                      <div className="text-indigo-600 font-orbitron font-bold text-xl opacity-20">{i + 1}</div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-900 text-lg">{topic.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">{topic.description}</p>
                      </div>
                    </div>
                    
                    {/* Learning Resources per Topic */}
                    <div className="mt-4 pt-4 border-t border-slate-100">
                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Study Materials</p>
                       <div className="flex flex-wrap gap-2">
                          {topic.resources?.map((res, idx) => (
                            <a 
                              key={idx} 
                              href={res.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-bold transition-all border ${
                                res.type === 'youtube' ? 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100' :
                                res.type === 'documentation' ? 'bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100' :
                                'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                              }`}
                            >
                              <ResourceIcon type={res.type} />
                              {res.title}
                            </a>
                          ))}
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-8 bg-slate-900 rounded-full"></div>
                <h3 className="text-xl font-orbitron font-bold text-slate-900">Module-Bound Labs</h3>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {course.practice_problems?.map((prob, i) => (
                  <div key={i} className="p-8 bg-slate-900 rounded-[2rem] border border-slate-800 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg className="w-16 h-16 text-indigo-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.4503-.335l-8.5 6a1 1 0 00-.335 1.45l8.5 6a1 1 0 001.4503-.335l-8.5-6a1 1 0 00.335-1.45l8.5-6z" clipRule="evenodd"/></svg>
                    </div>
                    <div className="flex justify-between mb-4 relative z-10">
                       <span className={`text-[9px] font-black px-4 py-1 rounded-full uppercase tracking-widest ${prob.difficulty === 'easy' ? 'bg-green-500/10 text-green-400' : 'bg-orange-500/10 text-orange-400'}`}>
                        {prob.difficulty || 'CORE'} LAB
                      </span>
                    </div>
                    <p className="text-indigo-50 text-sm md:text-base mb-4 leading-relaxed font-medium relative z-10">{prob.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="glass p-8 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl sticky top-48">
            <h3 className="text-xl font-orbitron font-bold mb-6 flex items-center gap-3">
              <svg className="w-6 h-6 text-indigo-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              Mastery Verification
            </h3>
            
            <div className="space-y-4">
              {course.tasks.map((task) => (
                <div key={task.id} className="space-y-3">
                  <div 
                    onClick={() => setActiveTask(activeTask === task.id ? null : task.id)}
                    className={`p-6 rounded-3xl border cursor-pointer transition-all ${completedTasks.includes(task.id) ? 'bg-green-500/10 border-green-500/20' : activeTask === task.id ? 'bg-indigo-600 border-indigo-500 shadow-xl shadow-indigo-500/20' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs md:text-sm font-bold pr-4">{task.description}</p>
                      {completedTasks.includes(task.id) && <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>}
                    </div>
                    <div className="flex justify-between text-[8px] font-black uppercase tracking-[0.2em] opacity-40">
                      <span>Module Milestone</span>
                      <span>{task.points} XP Available</span>
                    </div>
                  </div>

                  {activeTask === task.id && !completedTasks.includes(task.id) && (
                    <div className="p-6 bg-slate-800/50 rounded-3xl border border-white/10 animate-in space-y-4">
                      <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                        <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-2">MASTER PROMPT</p>
                        <p className="text-xs md:text-sm font-medium text-indigo-100">{task.question}</p>
                      </div>
                      
                      <div className="space-y-2">
                         <label className="text-[9px] font-black uppercase text-slate-500 ml-2">Your Workstation Submission</label>
                         <textarea 
                            className="w-full h-40 bg-slate-900 rounded-2xl p-4 text-xs font-mono outline-none border border-white/10 focus:border-indigo-500 transition-all shadow-inner"
                            placeholder={task.type === 'code' ? "// Type your code implementation here..." : "Explain the logical workflow..."}
                            value={submissionText}
                            onChange={(e) => setSubmissionText(e.target.value)}
                          />
                      </div>

                      <button 
                        disabled={evaluating === task.id || submissionText.trim().length < 15}
                        onClick={() => handleTaskSubmit(task)}
                        className="w-full py-4 bg-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
                      >
                        {evaluating === task.id ? 'ANALYZING MASTERY...' : 'SUBMIT FOR AI EVALUATION'}
                      </button>

                      {taskFeedback[task.id] && (
                        <div className={`p-5 rounded-2xl border ${taskFeedback[task.id].passed ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                          <div className="flex justify-between items-center mb-3">
                             <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${taskFeedback[task.id].passed ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></div>
                                <span className="text-[10px] font-black uppercase tracking-widest">Score: {taskFeedback[task.id].score}%</span>
                             </div>
                             <span className={`text-[10px] font-black uppercase tracking-widest ${taskFeedback[task.id].passed ? 'text-green-400' : 'text-red-400'}`}>
                               {taskFeedback[task.id].passed ? 'MISSION SUCCESS' : 'BELOW THRESHOLD'}
                             </span>
                          </div>
                          <p className="text-[11px] text-white/60 leading-relaxed italic">{taskFeedback[task.id].feedback}</p>
                          {!taskFeedback[task.id].passed && (
                            <p className="text-[9px] mt-4 font-black text-red-400 uppercase tracking-widest text-center">80% Required to unlock XP</p>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDeepDive;
