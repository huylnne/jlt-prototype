
import React from 'react';
import { UserStats, AudioTrack } from '../types';
import { Trophy, Clock, PlayCircle, Play } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Tooltip } from 'recharts';

interface HomeProps {
  user: { name: string; email: string };
  stats: UserStats;
  recentAudios: AudioTrack[];
  onPlay: (track: AudioTrack) => void;
  onNavigate: (path: string) => void;
}

const mockChartData = [
  { day: 'Mon', mins: 12 },
  { day: 'Tue', mins: 30 },
  { day: 'Wed', mins: 45 },
  { day: 'Thu', mins: 20 },
  { day: 'Fri', mins: 60 },
  { day: 'Sat', mins: 15 },
  { day: 'Sun', mins: 0 },
];

const Home: React.FC<HomeProps> = ({ user, stats, recentAudios, onPlay, onNavigate }) => {
  const handleNavigate = (path: string) => {
      switch(path) {
         case 'stats': onNavigate('/stats'); break;
         case 'achievements': onNavigate('/achievements'); break;
         case 'relax': onNavigate('/library'); break;
         case 'mistakes': onNavigate('/review'); break;
         case 'library': onNavigate('/library'); break;
         default: onNavigate(path);
      }
  };

  return (
    <div className="p-4 md:p-8 space-y-8 pb-24 max-w-7xl mx-auto">
      
      {/* Welcome Message */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl md:text-3xl font-extrabold text-brand-900">Welcome back, {user.name} 👋</h1>
           <p className="text-brand-600 font-medium">Ready for your daily session?</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <div className="bg-brand-100 p-6 rounded-2xl border border-brand-200 shadow-sm relative overflow-hidden group hover:border-brand-300 transition-colors cursor-pointer" onClick={() => handleNavigate('stats')}>
            <div className="absolute right-[-20px] top-[-20px] text-brand-500/10 group-hover:text-brand-500/20 transition-colors">
               <Clock size={100} />
            </div>
            <h3 className="text-brand-600 text-sm font-bold mb-1 uppercase tracking-wide">Total Listen Time</h3>
            <p className="text-3xl font-extrabold text-brand-900">{Math.floor(stats.totalTime / 60)}h {stats.totalTime % 60}m</p>
         </div>
         
         <div className="bg-brand-100 p-6 rounded-2xl border border-brand-200 shadow-sm relative overflow-hidden group hover:border-brand-300 transition-colors cursor-pointer" onClick={() => handleNavigate('stats')}>
            <div className="absolute right-[-20px] top-[-20px] text-brand-500/10 group-hover:text-brand-500/20 transition-colors">
               <Trophy size={100} />
            </div>
            <h3 className="text-brand-600 text-sm font-bold mb-1 uppercase tracking-wide">Quiz Accuracy</h3>
            <p className="text-3xl font-extrabold text-brand-500">{stats.quizAccuracy}%</p>
         </div>

         <div className="bg-white p-6 rounded-2xl border border-brand-100 shadow-sm relative overflow-hidden group">
             <h3 className="text-brand-600 text-sm font-bold mb-4 uppercase tracking-wide">Weekly Activity</h3>
             <div className="h-16 w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={mockChartData}>
                      <Bar dataKey="mins" fill="#4e7c29" radius={[4, 4, 0, 0]} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#e4efe3', border: 'none', borderRadius: '8px', color: '#1a3c1e', fontWeight: 'bold' }}
                        itemStyle={{ color: '#4e7c29' }}
                        cursor={{fill: 'transparent'}}
                      />
                   </BarChart>
                </ResponsiveContainer>
             </div>
         </div>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-2 gap-4">
         <button 
          onClick={() => handleNavigate('relax')}
          className="bg-jlt-peach hover:bg-orange-200 p-6 rounded-2xl text-left transition-transform hover:scale-[1.02] shadow-sm border-b-4 border-orange-200 flex flex-col justify-between h-32"
         >
            <span className="bg-white/40 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm text-brand-800">
               <PlayCircle size={24} fill="currentColor" className="text-brand-800" />
            </span>
            <div>
               <h3 className="text-xl font-bold text-brand-900">Relax Mode</h3>
               <p className="text-brand-800/70 text-sm font-medium">Auto-play & Chill</p>
            </div>
         </button>

         <button 
          onClick={() => handleNavigate('mistakes')}
          className="bg-white hover:bg-brand-50 border border-brand-100 p-6 rounded-2xl text-left transition-all hover:border-brand-300 flex flex-col justify-between h-32 shadow-sm"
         >
            <span className="bg-brand-100 text-brand-600 w-10 h-10 rounded-full flex items-center justify-center">
               <RotateCcwIcon />
            </span>
            <div>
               <h3 className="text-xl font-bold text-brand-900">Review Mistakes</h3>
               <p className="text-brand-500 text-sm font-medium">Improve your weak spots</p>
            </div>
         </button>
      </div>

      {/* Recent Audios */}
      <div>
         <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-brand-900">Recently Listening</h2>
            <button onClick={() => handleNavigate('library')} className="text-brand-600 font-bold text-sm hover:underline">View All</button>
         </div>
         <div className="space-y-3">
            {recentAudios.map(audio => (
               <div key={audio.id} onClick={() => onPlay(audio)} className="group flex items-center justify-between bg-brand-100 hover:bg-white p-3 rounded-xl border border-transparent hover:border-brand-300 cursor-pointer transition-all shadow-sm">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-brand-200 rounded-full flex items-center justify-center text-lg text-brand-700 shadow-inner">
                        🎵
                     </div>
                     <div>
                        <h4 className="font-bold text-brand-900 group-hover:text-brand-700 transition-colors">{audio.title}</h4>
                        <p className="text-xs text-brand-600 font-medium">{audio.status === 'NEW' ? 'New' : `${audio.playCount} plays`}</p>
                     </div>
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-brand-300 flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white group-hover:border-transparent transition-all">
                     <Play size={14} fill="currentColor" className="ml-0.5" />
                  </div>
               </div>
            ))}
         </div>
      </div>

    </div>
  );
};

const RotateCcwIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12"/><path d="M3 5v7h7"/></svg>
);

export default Home;
