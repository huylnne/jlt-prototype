
import React, { useState, useMemo } from 'react';
import { UserStats, AudioTrack } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Clock, Activity, TrendingUp, BarChart2, Trophy } from 'lucide-react';

interface StatsProps {
  stats: UserStats;
  audios: AudioTrack[];
}

// Mock Data Generators
const generateWeeklyData = () => [
  { name: 'Mon', minutes: 45 },
  { name: 'Tue', minutes: 30 },
  { name: 'Wed', minutes: 60 },
  { name: 'Thu', minutes: 20 },
  { name: 'Fri', minutes: 90 },
  { name: 'Sat', minutes: 15 },
  { name: 'Sun', minutes: 10 },
];

const generateMonthlyData = () => Array.from({ length: 4 }, (_, i) => ({
  name: `Week ${i + 1}`,
  minutes: Math.floor(Math.random() * 300) + 50
}));

const Stats: React.FC<StatsProps> = ({ stats, audios }) => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'all'>('week');
  
  // Derived Metrics
  const totalAudiosCount = audios.length;
  const avgListensPerAudio = totalAudiosCount > 0 ? (stats.totalListened / totalAudiosCount).toFixed(1) : '0';
  const correctAnswers = stats.totalCorrectQuizzes;
  
  // Estimate total questions attempted based on accuracy. 
  // If accuracy is 0, we assume 0 questions.
  const totalQuestionsAttempted = stats.quizAccuracy > 0 
    ? Math.round(correctAnswers / (stats.quizAccuracy / 100)) 
    : 0;
  const wrongAnswers = Math.max(0, totalQuestionsAttempted - correctAnswers);

  const pieData = [
    { name: 'Correct', value: correctAnswers || 1, color: '#4e7c29' }, // Default to 1 for visual if 0
    { name: 'Wrong', value: wrongAnswers, color: '#f87171' },
  ];
  
  // Adjust Pie Data for visual if empty
  const safePieData = (correctAnswers === 0 && wrongAnswers === 0) 
    ? [{ name: 'No Data', value: 1, color: '#e5e7eb' }] 
    : pieData;

  const chartData = useMemo(() => timeRange === 'week' ? generateWeeklyData() : generateMonthlyData(), [timeRange]);

  // Heatmap Mock (Last 90 days) - Memoized to prevent jitter on re-render
  const heatmapDays = useMemo(() => Array.from({ length: 84 }, (_, i) => ({
    date: i,
    level: Math.random() > 0.6 ? Math.floor(Math.random() * 4) : 0 // 0-3 intensity
  })), []);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto pb-24 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-extrabold text-brand-900 flex items-center gap-3">
          <BarChart2 className="text-brand-500" /> Statistics
        </h1>
        
        <div className="flex bg-white rounded-lg border border-brand-200 p-1 shadow-sm">
           <button 
             onClick={() => setTimeRange('week')}
             className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors ${timeRange === 'week' ? 'bg-brand-100 text-brand-700 shadow-sm' : 'text-brand-400 hover:text-brand-600'}`}
           >
             Week
           </button>
           <button 
             onClick={() => setTimeRange('month')}
             className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors ${timeRange === 'month' ? 'bg-brand-100 text-brand-700 shadow-sm' : 'text-brand-400 hover:text-brand-600'}`}
           >
             Month
           </button>
           <button 
             onClick={() => setTimeRange('all')}
             className={`px-4 py-1.5 rounded-md text-sm font-bold transition-colors ${timeRange === 'all' ? 'bg-brand-100 text-brand-700 shadow-sm' : 'text-brand-400 hover:text-brand-600'}`}
           >
             All
           </button>
        </div>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
         {/* Total Time */}
         <div className="bg-white p-5 rounded-2xl border border-brand-100 shadow-sm hover:border-brand-200 transition-colors">
            <div className="flex items-center gap-2 text-brand-400 mb-2 text-xs font-bold uppercase">
               <Clock size={16} /> Time Spent
            </div>
            <div className="text-2xl font-extrabold text-brand-900">
               {Math.floor(stats.totalTime / 60)}<span className="text-sm text-brand-500 ml-1 font-bold">h</span> {stats.totalTime % 60}<span className="text-sm text-brand-500 ml-1 font-bold">m</span>
            </div>
         </div>

         {/* Total Audios */}
         <div className="bg-white p-5 rounded-2xl border border-brand-100 shadow-sm hover:border-brand-200 transition-colors">
            <div className="flex items-center gap-2 text-brand-400 mb-2 text-xs font-bold uppercase">
               <Activity size={16} /> Total Listened
            </div>
            <div className="text-2xl font-extrabold text-brand-900">
               {stats.totalListened} <span className="text-sm text-brand-500 font-medium">tracks</span>
            </div>
            <div className="text-xs text-brand-400 mt-1 font-medium">Avg {avgListensPerAudio} per audio</div>
         </div>

         {/* Streak */}
         <div className="bg-white p-5 rounded-2xl border border-brand-100 shadow-sm hover:border-brand-200 transition-colors">
            <div className="flex items-center gap-2 text-brand-400 mb-2 text-xs font-bold uppercase">
               <TrendingUp size={16} /> Current Streak
            </div>
            <div className="text-2xl font-extrabold text-jlt-peach text-shadow-sm flex items-baseline gap-1" style={{ textShadow: '1px 1px 0 #ea580c' }}>
               {stats.streak} <span className="text-sm text-brand-500 font-medium text-shadow-none">days</span>
            </div>
         </div>

         {/* Quiz Accuracy */}
         <div className="bg-white p-5 rounded-2xl border border-brand-100 shadow-sm hover:border-brand-200 transition-colors">
            <div className="flex items-center gap-2 text-brand-400 mb-2 text-xs font-bold uppercase">
               <Trophy size={16} /> Accuracy
            </div>
            <div className="text-2xl font-extrabold text-brand-900">
               {stats.quizAccuracy}%
            </div>
            <div className="text-xs text-brand-400 mt-1 font-medium">{stats.totalCorrectQuizzes} Correct Answers</div>
         </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
         {/* Learning Activity Bar Chart */}
         <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-brand-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-brand-900">Learning Activity</h3>
                <span className="text-xs font-bold text-brand-400 bg-brand-50 px-2 py-1 rounded-md uppercase">Minutes</span>
            </div>
            <div className="h-64 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0fdf4" />
                     <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#6b7c6b', fontSize: 12, fontWeight: 'bold'}} 
                        dy={10}
                     />
                     <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#9ab09a', fontSize: 12}} 
                     />
                     <Tooltip 
                        cursor={{fill: '#f0fdf4', radius: 4}}
                        contentStyle={{ backgroundColor: '#1a3c1e', borderRadius: '12px', border: 'none', color: 'white', fontWeight: 'bold' }}
                        itemStyle={{ color: '#e4efe3' }}
                     />
                     <Bar dataKey="minutes" fill="#4e7c29" radius={[6, 6, 6, 6]} barSize={32} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Quiz Ratio Pie Chart */}
         <div className="bg-white p-6 rounded-3xl border border-brand-200 shadow-sm flex flex-col items-center justify-center">
            <h3 className="text-lg font-bold text-brand-900 mb-2 w-full text-left">Quiz Performance</h3>
            <div className="h-48 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                      <Pie
                        data={safePieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={4}
                      >
                        {safePieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                   </PieChart>
                </ResponsiveContainer>
                {/* Center Text */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <div className="text-3xl font-extrabold text-brand-900">{stats.quizAccuracy}%</div>
                </div>
            </div>
            <div className="flex justify-center gap-6 w-full mt-4 border-t border-brand-50 pt-4">
               <div className="flex flex-col items-center">
                  <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase mb-1">
                     <div className="w-2 h-2 rounded-full bg-brand-600"></div> Correct
                  </div>
                  <span className="text-brand-900 font-bold">{correctAnswers}</span>
               </div>
               <div className="flex flex-col items-center">
                  <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase mb-1">
                     <div className="w-2 h-2 rounded-full bg-red-400"></div> Wrong
                  </div>
                  <span className="text-brand-900 font-bold">{wrongAnswers}</span>
               </div>
            </div>
         </div>
      </div>

      {/* Heatmap Section */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-brand-200 shadow-sm">
         <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
                <h3 className="text-lg font-bold text-brand-900">Activity Heatmap</h3>
                <p className="text-brand-500 text-sm font-medium">Your daily learning streak over the last 3 months</p>
            </div>
            
            <div className="flex items-center gap-2 text-xs text-brand-400 font-bold bg-brand-50 px-3 py-2 rounded-lg self-start md:self-auto">
               <span>Less</span>
               <div className="flex gap-1 mx-1">
                  <div className="w-3 h-3 rounded-[2px] bg-brand-100"></div>
                  <div className="w-3 h-3 rounded-[2px] bg-brand-300"></div>
                  <div className="w-3 h-3 rounded-[2px] bg-brand-500"></div>
                  <div className="w-3 h-3 rounded-[2px] bg-brand-700"></div>
               </div>
               <span>More</span>
            </div>
         </div>
         
         {/* CSS Grid Heatmap */}
         <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
            {heatmapDays.map((day, i) => (
               <div 
                 key={i} 
                 className={`w-3 h-3 md:w-4 md:h-4 rounded-[3px] transition-all duration-300 hover:scale-125 cursor-help ${
                    day.level === 0 ? 'bg-brand-100/50' :
                    day.level === 1 ? 'bg-brand-300' :
                    day.level === 2 ? 'bg-brand-500' :
                    'bg-brand-800'
                 }`}
                 title={`Day ${i+1}: ${day.level > 0 ? 'Active' : 'Inactive'}`}
               ></div>
            ))}
         </div>
         <div className="mt-6 pt-4 border-t border-brand-100 flex flex-col md:flex-row justify-between items-center gap-2 text-sm">
             <span className="text-brand-600 font-medium">
                You have been active on <span className="font-bold text-brand-800">{heatmapDays.filter(d => d.level > 0).length} days</span>.
             </span>
             <span className="text-brand-400 font-bold">Keep the streak alive! 🔥</span>
         </div>
      </div>
    </div>
  );
};

export default Stats;
