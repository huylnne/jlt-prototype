import React from 'react';
import { UserStats, Achievement } from '../types';
import { Trophy, Lock, Star, Medal, Zap, Disc, CheckCircle2 } from 'lucide-react';

interface AchievementsProps {
  stats: UserStats;
  achievements: Achievement[];
  unlockedIds: string[];
}

const Achievements: React.FC<AchievementsProps> = ({ stats, achievements, unlockedIds }) => {
  
  // Calculate progress to next level (Assuming 100 EXP per level)
  const expForNextLevel = 100;
  const progressPercent = (stats.exp / expForNextLevel) * 100;

  // Icon mapping helper
  const getIcon = (iconName: string, size: number = 24) => {
     switch(iconName) {
        case 'Zap': return <Zap size={size} />;
        case 'Disc': return <Disc size={size} />;
        case 'CheckCircle2': return <CheckCircle2 size={size} />;
        case 'Star': return <Star size={size} />;
        case 'Trophy': return <Trophy size={size} />;
        case 'Medal': return <Medal size={size} />;
        default: return <Medal size={size} />;
     }
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto pb-24 animate-fade-in">
       <h1 className="text-2xl font-extrabold text-brand-900 mb-8 flex items-center gap-3">
          <Trophy className="text-brand-500" /> Achievements
       </h1>

       {/* Level Header Card */}
       <div className="bg-brand-900 rounded-3xl p-6 md:p-10 text-white shadow-xl mb-10 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-brand-800 rounded-full -mr-16 -mt-16 opacity-50"></div>
          <div className="absolute left-0 bottom-0 w-40 h-40 bg-brand-700 rounded-full -ml-10 -mb-10 opacity-30"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
             {/* Level Circle */}
             <div className="w-32 h-32 rounded-full border-8 border-brand-700 flex flex-col items-center justify-center bg-brand-800 shadow-inner">
                <span className="text-xs font-bold text-brand-300 uppercase tracking-wider">Level</span>
                <span className="text-5xl font-extrabold text-jlt-peach">{stats.level}</span>
             </div>

             {/* Progress Info */}
             <div className="flex-1 w-full">
                <div className="flex justify-between items-end mb-2">
                   <div>
                      <h2 className="text-2xl font-bold">{stats.exp} <span className="text-brand-300 text-base">/ {expForNextLevel} EXP</span></h2>
                      <p className="text-brand-200 text-sm">Keep listening and taking quizzes to level up!</p>
                   </div>
                   <div className="text-right hidden md:block">
                      <div className="text-jlt-peach font-bold text-lg">{unlockedIds.length} / {achievements.length}</div>
                      <div className="text-brand-400 text-xs uppercase">Badges Unlocked</div>
                   </div>
                </div>
                
                {/* Progress Bar */}
                <div className="h-4 bg-brand-800 rounded-full overflow-hidden border border-brand-700">
                   <div 
                     className="h-full bg-gradient-to-r from-jlt-peach to-orange-400 shadow-[0_0_10px_rgba(245,220,184,0.5)] transition-all duration-1000 ease-out"
                     style={{ width: `${progressPercent}%` }}
                   ></div>
                </div>
             </div>
          </div>
       </div>

       {/* Badges Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((badge) => {
             const isUnlocked = unlockedIds.includes(badge.id);
             
             return (
                <div 
                  key={badge.id}
                  className={`p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 ${
                     isUnlocked 
                     ? 'bg-white border-brand-200 shadow-sm hover:border-brand-300 hover:shadow-md' 
                     : 'bg-brand-50/50 border-transparent opacity-70 grayscale'
                  }`}
                >
                   <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 ${
                      isUnlocked 
                      ? 'bg-jlt-sage text-brand-600 shadow-inner' 
                      : 'bg-gray-200 text-gray-400'
                   }`}>
                      {isUnlocked ? getIcon(badge.icon, 32) : <Lock size={24} />}
                   </div>
                   
                   <div>
                      <h3 className={`font-bold ${isUnlocked ? 'text-brand-900' : 'text-gray-500'}`}>{badge.title}</h3>
                      <p className="text-xs text-brand-500/80 leading-tight mt-1 font-medium">
                         {badge.description}
                      </p>
                      {isUnlocked && (
                         <span className="inline-block mt-2 text-[10px] bg-brand-100 text-brand-600 px-2 py-0.5 rounded-full font-bold">
                            Unlocked
                         </span>
                      )}
                   </div>
                </div>
             );
          })}
       </div>
    </div>
  );
};

export default Achievements;