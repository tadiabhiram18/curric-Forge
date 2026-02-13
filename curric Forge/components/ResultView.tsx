
import React from 'react';
import { Curriculum, Course } from '../types';
import { downloadAsPDF } from '../utils/exportUtils';

interface ResultViewProps {
  curriculum: Curriculum;
  points: number;
  completedTasks: string[];
  onCourseClick: (course: Course) => void;
}

const ResultView: React.FC<ResultViewProps> = ({ curriculum, points, completedTasks, onCourseClick }) => {
  // Defensive checks for curriculum structure to prevent crashes if AI output is slightly malformed
  const semesters = curriculum?.semesters || [];
  const allCourses = semesters.flatMap(s => s.courses || []);
  const allTasks = allCourses.flatMap(c => c.tasks || []);
  const totalTasks = allTasks.length;
  
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;
  
  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 md:space-y-12 pb-24 fade-in px-2 md:px-0">
      {/* Header & Main Stats */}
      <div className="glass p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-white shadow-xl bg-white/40 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10">
        <div className="space-y-4 text-center md:text-left">
          <div className="space-y-1">
             <span className="text-[9px] font-black uppercase text-indigo-500 tracking-[0.3em]">Neural Pathway Verified</span>
             <h2 className="text-2xl md:text-4xl font-orbitron font-bold text-slate-900 tracking-tight leading-tight">
               {curriculum.program_title || 'Unstructured Mastery Path'}
             </h2>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-4 justify-center md:justify-start">
             <div className="flex items-center gap-2 bg-slate-100 text-slate-600 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[9px] md:text-[10px] font-black uppercase border border-slate-200">
               <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               {curriculum.duration || `${curriculum.total_days || '??'} Day Sprint`}
             </div>
             <span className="bg-indigo-600 text-white px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[9px] md:text-[10px] font-black uppercase shadow-lg shadow-indigo-500/20">
               {points} XP Rank
             </span>
          </div>
        </div>

        <div className="w-full md:w-64 space-y-3">
          <div className="flex justify-between items-end px-1">
            <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Mastery Status</span>
            <span className="text-lg md:text-xl font-orbitron font-bold text-indigo-600">{progressPercent}%</span>
          </div>
          <div className="h-2.5 md:h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      </div>

      {/* Semesters Loop */}
      <div className="space-y-12">
        {semesters.map((semester) => (
          <div key={semester.semester} className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200"></div>
              <h3 className="text-xs md:text-sm font-orbitron font-bold text-slate-400 uppercase tracking-[0.3em]">
                Module {semester.semester}
              </h3>
              <div className="h-px flex-1 bg-slate-200"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {(semester.courses || []).map((course) => (
                <div 
                  key={course.id} 
                  onClick={() => onCourseClick(course)}
                  className="glass p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] bg-white border border-slate-100 hover:border-indigo-400 transition-all cursor-pointer group shadow-sm hover:shadow-2xl active:scale-[0.98]"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-orbitron font-bold text-lg md:text-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      {course.course_name ? course.course_name[0] : 'C'}
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] md:text-[10px] font-black text-slate-300 uppercase block">Knowledge</span>
                      <span className="text-xs md:text-sm font-bold text-indigo-600">
                        {course.topics?.length || 0} Topics
                      </span>
                    </div>
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-slate-900 mb-2 leading-tight">{course.course_name}</h4>
                  <p className="text-[11px] md:text-xs text-slate-500 font-medium mb-4 leading-relaxed line-clamp-2">
                    {course.learning_outcomes?.[0] || 'Focus on fundamental principles and industry mastery.'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {(course.topics || []).slice(0, 2).map((t, i) => (
                      <span key={i} className="text-[8px] md:text-[9px] font-black uppercase bg-slate-50 text-slate-500 px-2.5 py-1 rounded-full border border-slate-100">
                        {t.title}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-6 pt-12">
        <div className="max-w-xl w-full text-center space-y-4">
          <h4 className="text-lg font-orbitron font-bold text-slate-900">Final Milestone Project</h4>
          <p className="text-sm text-slate-500 leading-relaxed italic">"{curriculum.capstone_project || 'Comprehensive Capstone Demonstration'}"</p>
        </div>
        
        <button 
          onClick={() => downloadAsPDF(curriculum)}
          className="flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-2xl font-orbitron font-bold text-xs shadow-2xl hover:bg-indigo-600 transition-all active:scale-[0.95]"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          EXPORT FULL SYLLABUS (PDF)
        </button>
      </div>
    </div>
  );
};

export default ResultView;
