
import React, { useState, useEffect, useRef } from 'react';
import { AudioTrack, UserStats, AudioStatus, QuizType, Quiz, Folder, Mistake, Achievement } from './types';
import { Home as HomeIcon, Library, User as UserIcon, Settings as SettingsIcon, Folder as FolderIcon, Search, Flame, Brain, Trophy, BarChart2, LogOut } from 'lucide-react';

// Pages
import Home from './pages/Home';
import AudioList from './pages/AudioList';
import AudioDetail from './pages/AudioDetail';
import FolderList from './pages/FolderList';
import FolderDetail from './pages/FolderDetail';
import AddAudio from './pages/AddAudio';
import EditAudio from './pages/EditAudio';
import EditQuiz from './pages/EditQuiz';
import ReviewMistakes from './pages/ReviewMistakes';
import Achievements from './pages/Achievements';
import Stats from './pages/Stats';
import UserProfile from './pages/UserProfile';
import MiniPlayer from './components/MiniPlayer';
import LevelUpModal from './components/LevelUpModal';

// --- ACHIEVEMENT DATA ---
const ACHIEVEMENTS_LIST: Achievement[] = [
   { id: 'streak_3', icon: 'Zap', title: 'Momentum', description: 'Achieve a 3-day streak', condition: (s) => s.streak >= 3 },
   { id: 'streak_7', icon: 'Zap', title: 'Unstoppable', description: 'Achieve a 7-day streak', condition: (s) => s.streak >= 7 },
   { id: 'listen_100', icon: 'Disc', title: 'Audiophile', description: 'Listen to 100 audio tracks', condition: (s) => s.totalListened >= 100 },
   { id: 'quiz_50', icon: 'CheckCircle2', title: 'Sharp Mind', description: 'Answer 50 quizzes correctly', condition: (s) => s.totalCorrectQuizzes >= 50 },
   { id: 'level_10', icon: 'Star', title: 'Master', description: 'Reach Level 10', condition: (s) => s.level >= 10 },
   { id: 'folder_1', icon: 'Trophy', title: 'Organizer', description: 'Complete 1 Folder', condition: (s) => s.completedFolders >= 1 },
];

// MOCK DATA
const MOCK_USER = { name: 'Duc Manh', email: 'ducmanh@example.com' };
const INITIAL_STATS: UserStats = {
  streak: 2,
  totalListened: 12,
  totalTime: 420,
  level: 1,
  exp: 45,
  quizAccuracy: 85,
  totalCorrectQuizzes: 15,
  completedFolders: 0,
  consecutiveCorrect: 0
};

const MOCK_FOLDERS: Folder[] = [
   { id: 'f1', name: 'General English', isPublic: true, count: 2 },
   { id: 'f2', name: 'Business', isPublic: false, count: 1 },
   { id: 'f3', name: 'Travel Vocabulary', isPublic: false, count: 0 },
];

const MOCK_AUDIOS: AudioTrack[] = [
  {
    id: '1', title: 'Daily Conversation: At the Cafe', url: '', duration: 185, folderId: 'f1', status: AudioStatus.NEW, isFavorite: false, playCount: 0,
    // Use a template literal so internal quotes don't break the string.
   script: `In the twenty-first century, focus has quietly become one of the most valuable abilities a person can have. It's strange if you think about it. Humans have built the most advanced tools in history—devices that let us learn anything, connect instantly, and create without limits. And yet, despite all this progress, people say they find it harder than ever to concentrate. Why?

To understand this problem, we have to begin with the environment we've created for ourselves. Every app, every notification, every banner, every sound has been intentionally designed to pull our attention. Companies compete not for our money, but for our minutes—and especially for our moments of boredom, because boredom is the doorway to focus. When boredom disappears, deep work disappears with it.

Scene: A young woman, Anna, sits at a desk.
She opens her laptop, determined to work on a report. She types exactly three lines before a tiny bubble appears on the corner of her screen: "Your package is arriving today."
She tells herself she'll ignore it. But her brain has already been interrupted. The thread of her thought breaks, and like a reflex, her hand reaches for the phone.

This isn't a lack of discipline. It's biology.

Smartphones, social media, and streaming platforms reward the brain with tiny shots of dopamine. Short, fast, enjoyable bursts that feel harmless but stack up like sugar. And just as people who eat sugar constantly struggle to enjoy natural sweetness, people who consume constant digital stimulation struggle to enjoy slow, meaningful work.

But there's another layer to this problem. The digital world has subtly changed how we value time.

A century ago, if you read a book for three hours, no one questioned it. Today, if someone spends three hours doing anything without checking their phone, they call it "being productive," as if it were an unusual achievement. The modern world has turned uninterrupted attention into a rare event.

And yet, ironically, most people feel dissatisfied because they're always busy but rarely fulfilled. Activity is high, but progress is low. Everyone is doing more, but experiencing less.

So what's the real solution?
Not deleting every app. Not escaping to a mountain forest. The real solution starts with intention.

The first step to reclaiming focus is to decide what actually deserves your attention. You cannot control the existence of distractions, but you can control which ones you let in. Start by choosing one hour a day where you protect your mind. One hour where the phone is not king. Where your thoughts have space to breathe.

At first, it feels uncomfortable, like withdrawal. The world around you seems quieter, but your mind seems louder. You notice anxiety, boredom, impatience. But if you stay with it—if you allow those feelings to wash over you without reaching for a screen—you rediscover something powerful: the ability to think deeply.

After a few days, your brain starts to remember how to focus. Your ideas get clearer. You finish work faster. You feel less exhausted. Not because life became easier, but because your mind became calmer.

Anna (reflecting):
"I always thought I had a discipline problem," she says. "But now I realize I had an environment problem. I was losing to a machine designed to beat me. When I changed the environment, the discipline came naturally."

The digital age isn't the enemy. The tools are not the problem. The real challenge is learning to use them without letting them use us.

Focus will not come back automatically. But if you protect it, if you train it like a muscle, it becomes one of the greatest advantages you can have in a world full of distractions.

And in the end, the ability to concentrate isn't just about getting more work done. It's about living a life with fewer regrets, more clarity, and a mind that truly belongs to you.
`,
    quizzes: [{ id: 'q1', question: "What did the customer order?", options: ["Tea", "Large Coffee", "Sandwich", "Water"], correctAnswer: 1, explanation: "The customer explicitly asks for a large coffee.", type: QuizType.MULTIPLE_CHOICE }]
  },
  {
    id: '2', title: 'Business Meeting Basics', url: '', duration: 320, folderId: 'f2', status: AudioStatus.COMPLETED, isFavorite: true, playCount: 5,
    script: "Good morning everyone. Let's get started. Today we need to discuss the quarterly sales figures. As you can see from the chart, our revenue has increased by 15%. This is a great achievement for the team.",
    quizzes: [{ id: 'q2', question: "How much did revenue increase?", options: ["5%", "10%", "15%", "20%"], correctAnswer: 2, explanation: "The speaker mentions a 15% increase in revenue.", type: QuizType.MULTIPLE_CHOICE }]
  },
  {
    id: '3', title: 'Tech Talk: AI Revolution', url: '', duration: 245, folderId: 'f1', status: AudioStatus.IN_PROGRESS, isFavorite: false, playCount: 1,
    script: "Artificial Intelligence is transforming how we live and work. From self-driving cars to personalized recommendations on streaming services, AI is everywhere. However, it also raises ethical questions about privacy and job displacement.",
    quizzes: [{ id: 'q3', question: "What is one concern mentioned about AI?", options: ["Speed", "Cost", "Privacy", "Accuracy"], correctAnswer: 2, explanation: "The speaker mentions ethical questions about privacy.", type: QuizType.MULTIPLE_CHOICE }]
  }
];

// --- Header Component ---
const TopHeader: React.FC<{ user: { name: string; email: string }, stats: UserStats, onNavigate: (path: string) => void, onLogout: () => void }> = ({ user, stats, onNavigate, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-brand-500 border-b border-brand-600 flex items-center justify-between px-4 md:px-6 shrink-0 z-20 shadow-md relative">
      {/* Left: Logo */}
      <div className="flex items-center gap-2 w-64"> 
         <div className="w-8 h-8 bg-jlt-cream rounded-lg flex items-center justify-center font-bold text-brand-500 text-lg shadow-sm">J</div>
         <span className="font-bold text-xl tracking-tight text-white">JLT</span>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-2xl mx-4 md:mx-8 hidden md:block">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-brand-200 group-focus-within:text-white transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-brand-400 rounded-full leading-5 bg-brand-600/50 text-white placeholder-brand-200 focus:outline-none focus:bg-brand-600 focus:border-white focus:ring-1 focus:ring-white sm:text-sm transition-all shadow-inner"
            placeholder="Search audio..."
          />
        </div>
      </div>

      {/* Right: Stats & Profile */}
      <div className="flex items-center gap-3 md:gap-6">
         <div className="hidden md:block bg-jlt-peach text-brand-900 px-3 py-1 rounded-full text-sm font-bold shadow-sm border-b-2 border-orange-300 cursor-pointer hover:translate-y-0.5 transition-transform">
            Relax
         </div>

         <div className="hidden md:block bg-jlt-peach text-brand-900 px-3 py-1 rounded-full text-sm font-bold shadow-sm border-b-2 border-orange-300 cursor-pointer hover:translate-y-0.5 transition-transform">
            Add Audio
         </div>

        {/* Streak */}
        <div className="flex items-center gap-1.5 bg-brand-600/50 px-3 py-1.5 rounded-lg border border-brand-400/30">
           <Flame className="text-jlt-peach fill-jlt-peach" size={16} />
           <span className="font-bold text-jlt-peach text-sm">{stats.streak}</span>
        </div>

        {/* Level Info */}
        <div className="hidden md:flex flex-col items-end cursor-pointer" onClick={() => onNavigate('/achievements')}>
           <span className="text-sm font-bold text-white leading-none">Level {stats.level}</span>
           <span className="text-[10px] font-medium text-brand-100 leading-none mt-1">{stats.exp}/100 EXP</span>
        </div>

        {/* Avatar & Dropdown */}
        <div className="relative" ref={menuRef}>
            <div 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className={`h-9 w-9 rounded-full border flex items-center justify-center text-brand-600 overflow-hidden cursor-pointer transition-colors ${isMenuOpen ? 'bg-white border-white ring-2 ring-brand-300' : 'bg-brand-100 border-brand-200 hover:border-white hover:bg-white'}`}
            >
              <UserIcon size={20} />
            </div>

            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-xl border border-brand-100 overflow-hidden animate-fade-in z-50">
                  <div className="p-4 bg-brand-50 border-b border-brand-100">
                      <p className="text-brand-900 font-bold truncate">{user.name}</p>
                      <p className="text-brand-500 text-xs truncate">{user.email}</p>
                  </div>
                  <div className="p-2">
                      <button 
                        onClick={() => { setIsMenuOpen(false); onNavigate('/profile'); }}
                        className="w-full text-left px-4 py-3 rounded-xl hover:bg-brand-50 text-brand-700 font-bold text-sm flex items-center gap-3 transition-colors"
                      >
                          <UserIcon size={18} /> My Profile
                      </button>
                      <div className="h-px bg-brand-100 my-1"></div>
                      <button 
                        onClick={() => { setIsMenuOpen(false); onLogout(); }}
                        className="w-full text-left px-4 py-3 rounded-xl hover:bg-rose-50 text-rose-500 font-bold text-sm flex items-center gap-3 transition-colors"
                      >
                          <LogOut size={18} /> Logout
                      </button>
                  </div>
              </div>
            )}
        </div>
      </div>
    </header>
  );
};

// --- Simple Layout Component ---
const Layout: React.FC<{ 
  children: React.ReactNode, 
  user: any, 
  stats: UserStats,
  currentPath: string,
  onNavigate: (path: string) => void,
  onLogout: () => void
}> = ({ children, user, stats, currentPath, onNavigate, onLogout }) => {

  const navItems = [
    { icon: <HomeIcon size={20} />, label: 'Home', path: '/home' },
    { icon: <FolderIcon size={20} />, label: 'Folders', path: '/folders' },
    { icon: <Library size={20} />, label: 'Library', path: '/library' },
    { icon: <BarChart2 size={20} />, label: 'Stats', path: '/stats' },
    { icon: <Brain size={20} />, label: 'Review', path: '/review' },
    { icon: <Trophy size={20} />, label: 'Achievements', path: '/achievements' },
  ];

  return (
    <div className="flex flex-col h-screen bg-jlt-cream text-brand-900">
      {/* 1. Top Header - Fixed at Top */}
      <TopHeader user={user} stats={stats} onNavigate={onNavigate} onLogout={onLogout} />
      
      {/* 2. Main Body Area (Sidebar + Content) */}
      <div className="flex flex-1 overflow-hidden relative">
         
         {/* Sidebar - Desktop */}
         <aside className="hidden md:flex flex-col w-64 bg-white border-r border-brand-100 transition-all duration-300 z-10 shadow-sm">
            <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
               <div className="mb-6 px-4 text-xs font-bold text-brand-400 uppercase tracking-wider">
                  Menu
               </div>
               {navItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => onNavigate(item.path)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group relative overflow-hidden font-bold ${
                       currentPath.startsWith(item.path) 
                       ? 'bg-brand-100 text-brand-600' 
                       : 'text-brand-900/60 hover:bg-brand-50 hover:text-brand-700'
                    }`}
                  >
                     {currentPath.startsWith(item.path) && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-500 rounded-r-full" />
                     )}
                     <div className={`transition-transform duration-200 group-hover:scale-110 ${currentPath.startsWith(item.path) ? 'scale-110 text-brand-600' : ''}`}>
                        {item.icon}
                     </div>
                     <span className="text-sm">{item.label}</span>
                  </button>
               ))}
         
            </div>
         </aside>

         {/* Content Area */}
         <main className="flex-1 overflow-y-auto bg-jlt-cream relative scroll-smooth">
            {children}
         </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-brand-100 z-40 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
         <div className="flex justify-around items-center p-2">
            {navItems.map((item) => (
               <button
                 key={item.path}
                 onClick={() => onNavigate(item.path)}
                 className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                    currentPath.startsWith(item.path) ? 'text-brand-600' : 'text-brand-900/40 active:text-brand-600'
                 }`}
               >
                  {React.cloneElement(item.icon as React.ReactElement<any>, { size: 24, strokeWidth: 2.5 })}
                  <span className="text-[10px] mt-1 font-bold">{item.label}</span>
               </button>
            ))}
         </div>
      </nav>

    </div>
  );
};

// --- App Component ---
const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPath, setCurrentPath] = useState('/home');
  
  // Audio State
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  
  // Data State
  const [audios, setAudios] = useState<AudioTrack[]>(MOCK_AUDIOS);
  const [folders, setFolders] = useState<Folder[]>(MOCK_FOLDERS);
  const [stats, setStats] = useState<UserStats>(INITIAL_STATS);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  
  // UI State
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [expAnimation, setExpAnimation] = useState<{ id: number; amount: number } | null>(null);
  
  // Mistakes State
  const [mistakes, setMistakes] = useState<Mistake[]>([]);

  // --- ACHIEVEMENT LOGIC ---
  const checkAchievements = (currentStats: UserStats) => {
     ACHIEVEMENTS_LIST.forEach(achievement => {
        if (!unlockedAchievements.includes(achievement.id)) {
           if (achievement.condition(currentStats)) {
              setUnlockedAchievements(prev => [...prev, achievement.id]);
              // Optionally show a toast here for achievement unlock
              // alert(`Achievement Unlocked: ${achievement.title}`); 
           }
        }
     });
  };

  // --- EXP & LEVEL LOGIC ---
  const handleGainExp = (amount: number) => {
     // Trigger Animation
     setExpAnimation({ id: Date.now(), amount });
     setTimeout(() => setExpAnimation(null), 1500);

     setStats(prev => {
        let newExp = prev.exp + amount;
        let newLevel = prev.level;
        let leveledUp = false;

        // Simple Level Formula: 100 EXP per level for now
        const expThreshold = 100; 

        while (newExp >= expThreshold) {
           newExp -= expThreshold;
           newLevel++;
           leveledUp = true;
        }
        
        if (leveledUp) {
           setShowLevelUp(true);
        }

        const newStats = {
           ...prev,
           exp: newExp,
           level: newLevel
        };
        
        checkAchievements(newStats);
        return newStats;
     });
  };

  const handleCorrectAnswer = (fromReview: boolean = false) => {
      const expGain = fromReview ? 5 : 10; // 10 XP for fresh quiz, 5 for review
      handleGainExp(expGain);
      
      setStats(prev => {
          const newStats = {
            ...prev,
            totalCorrectQuizzes: prev.totalCorrectQuizzes + 1,
            consecutiveCorrect: fromReview ? prev.consecutiveCorrect : prev.consecutiveCorrect + 1 
          };
          checkAchievements(newStats);
          return newStats;
      });
  };

  // Handlers
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPath('/home');
    // Reset other states if necessary
  };

  const handlePlay = (track: AudioTrack) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    // Increment listen count logic could go here in a real app
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
     // Simple next logic
     if(!currentTrack) return;
     const idx = audios.findIndex(a => a.id === currentTrack.id);
     if(idx < audios.length - 1) setCurrentTrack(audios[idx + 1]);
     else setCurrentTrack(audios[0]); // Loop
  };

  const handlePrev = () => {
     if(!currentTrack) return;
     const idx = audios.findIndex(a => a.id === currentTrack.id);
     if(idx > 0) setCurrentTrack(audios[idx - 1]);
  };

  const toggleFavorite = (id: string) => {
     setAudios(prev => prev.map(a => a.id === id ? { ...a, isFavorite: !a.isFavorite } : a));
     if(currentTrack?.id === id) {
        setCurrentTrack(prev => prev ? { ...prev, isFavorite: !prev.isFavorite } : null);
     }
  };

  const createFolder = (name: string, isPublic: boolean) => {
     const newFolder: Folder = {
        id: `f${Date.now()}`,
        name,
        isPublic,
        count: 0
     };
     setFolders(prev => [...prev, newFolder]);
  };

  const updateFolder = (folderId: string, updates: Partial<Folder>) => {
    setFolders(prev => prev.map(f => f.id === folderId ? { ...f, ...updates } : f));
  };

  const removeAudioFromFolder = (audioId: string, folderId: string) => {
     // Update audio locally
     setAudios(prev => prev.map(a => a.id === audioId ? { ...a, folderId: '' } : a));
     // Update folder count locally
     setFolders(prev => prev.map(f => f.id === folderId ? { ...f, count: Math.max(0, f.count - 1) } : f));
  };

  const handleAddAudio = (newAudio: AudioTrack) => {
     setAudios(prev => [newAudio, ...prev]);
     // Update folder count
     if(newAudio.folderId) {
       setFolders(prev => prev.map(f => f.id === newAudio.folderId ? { ...f, count: f.count + 1 } : f));
     }
     setCurrentPath('/library'); // Return to list
  };

  const handleUpdateAudio = (updatedAudio: AudioTrack) => {
    const oldAudio = audios.find(a => a.id === updatedAudio.id);
    
    // Update audios list
    setAudios(prev => prev.map(a => a.id === updatedAudio.id ? updatedAudio : a));
    
    // Update current track if it's the one being edited
    if (currentTrack?.id === updatedAudio.id) {
      setCurrentTrack(updatedAudio);
    }

    // Update folder counts if changed
    if (oldAudio && oldAudio.folderId !== updatedAudio.folderId) {
        setFolders(prev => prev.map(f => {
            if (f.id === oldAudio.folderId) return { ...f, count: Math.max(0, f.count - 1) };
            if (f.id === updatedAudio.folderId) return { ...f, count: f.count + 1 };
            return f;
        }));
    }

    // Return to Detail View if coming from edit
    if (currentPath.startsWith('/edit-audio')) {
        setCurrentPath('/library');
        setIsDetailOpen(true);
    }
  };

  const handleDeleteAudio = (id: string) => {
     const audio = audios.find(a => a.id === id);
     if (audio && audio.folderId) {
        // Decrement folder count
        setFolders(prev => prev.map(f => f.id === audio.folderId ? { ...f, count: Math.max(0, f.count - 1) } : f));
     }
     
     setAudios(prev => prev.filter(a => a.id !== id));
     
     if (currentTrack?.id === id) {
        setCurrentTrack(null);
        setIsPlaying(false);
        setIsDetailOpen(false);
     }
  };

  const handleMoveAudio = (audioId: string, newFolderId: string) => {
     const audio = audios.find(a => a.id === audioId);
     if (!audio || audio.folderId === newFolderId) return;

     // Decrement old folder
     if (audio.folderId) {
        setFolders(prev => prev.map(f => f.id === audio.folderId ? { ...f, count: Math.max(0, f.count - 1) } : f));
     }
     // Increment new folder
     setFolders(prev => prev.map(f => f.id === newFolderId ? { ...f, count: f.count + 1 } : f));

     // Update audio
     setAudios(prev => prev.map(a => a.id === audioId ? { ...a, folderId: newFolderId } : a));

     if (currentTrack?.id === audioId) {
        setCurrentTrack(prev => prev ? { ...prev, folderId: newFolderId } : null);
     }
  };

  const handleUpdateQuizzes = (audioId: string, newQuizzes: Quiz[]) => {
    setAudios(prev => prev.map(a => a.id === audioId ? { ...a, quizzes: newQuizzes } : a));
    if (currentTrack?.id === audioId) {
      setCurrentTrack(prev => prev ? { ...prev, quizzes: newQuizzes } : null);
    }
    // Return to the library or wherever logic dictates, and reopen detail
    setCurrentPath('/library');
    setIsDetailOpen(true);
  };

  // Mistake Handlers
  const handleAddMistake = (audioId: string, quizId: string) => {
      setMistakes(prev => {
          // Avoid duplicates for the same quiz session if user is spamming
          if (prev.some(m => m.audioId === audioId && m.quizId === quizId)) return prev;
          // Reset consecutive correct streak on error
          setStats(s => ({ ...s, consecutiveCorrect: 0 }));
          return [...prev, { audioId, quizId, timestamp: Date.now() }];
      });
  };

  const handleMistakeCorrect = (mistake: Mistake) => {
      setMistakes(prev => prev.filter(m => !(m.audioId === mistake.audioId && m.quizId === mistake.quizId)));
      handleCorrectAnswer(true); // Trigger Review EXP
  };

  const handleMistakeWrong = (mistake: Mistake) => {
      setMistakes(prev => {
          const filtered = prev.filter(m => !(m.audioId === mistake.audioId && m.quizId === mistake.quizId));
          return [...filtered, { ...mistake, timestamp: Date.now() }]; // Move to end
      });
  };

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  const renderContent = () => {
    if (currentPath === '/home' || currentPath === '/') {
        return <Home 
            user={MOCK_USER} 
            stats={stats} 
            recentAudios={audios.slice(0, 3)}
            onPlay={handlePlay}
            onNavigate={handleNavigate} 
         />;
    }
    if (currentPath === '/stats') {
        return <Stats stats={stats} audios={audios} />;
    }
    if (currentPath === '/library') {
        return <AudioList 
            audios={audios} 
            folders={folders}
            onPlay={handlePlay} 
            onSelect={(track) => { setCurrentTrack(track); setIsDetailOpen(true); }}
            onAddAudio={() => setCurrentPath('/add-audio')}
            onDelete={handleDeleteAudio}
            onMove={handleMoveAudio}
            onEdit={(track) => setCurrentPath(`/edit-audio/${track.id}`)}
         />;
    }
    if (currentPath === '/achievements') {
       return <Achievements 
            stats={stats} 
            achievements={ACHIEVEMENTS_LIST} 
            unlockedIds={unlockedAchievements} 
        />;
    }
    if (currentPath === '/profile') {
      return <UserProfile user={MOCK_USER} onBack={() => setCurrentPath('/home')} />;
    }
    if (currentPath === '/review') {
        return <ReviewMistakes 
            mistakes={mistakes}
            audios={audios}
            onPlayAudio={(track) => {
                setCurrentTrack(track);
                setIsPlaying(true);
            }}
            onCorrect={handleMistakeCorrect}
            onWrong={handleMistakeWrong}
            onBack={() => setCurrentPath('/home')}
            isPlaying={isPlaying}
            currentTrackId={currentTrack?.id}
            onPause={() => setIsPlaying(false)}
        />;
    }
    if (currentPath === '/add-audio') {
        return <AddAudio 
            folders={folders}
            onSave={handleAddAudio}
            onCancel={() => setCurrentPath('/library')}
            isPlayerVisible={!!currentTrack}
        />;
    }
    if (currentPath.startsWith('/edit-audio/')) {
        const audioId = currentPath.split('/')[2];
        const audioToEdit = audios.find(a => a.id === audioId);
        if (audioToEdit) {
            return <EditAudio 
                audio={audioToEdit}
                folders={folders}
                onSave={handleUpdateAudio}
                onCancel={() => { setCurrentPath('/library'); setIsDetailOpen(true); }}
                isPlayerVisible={!!currentTrack}
            />
        } else {
           return <div className="p-8">Audio not found</div>;
        }
    }
    if (currentPath.startsWith('/edit-quiz/')) {
        const audioId = currentPath.split('/')[2];
        const audioToEdit = audios.find(a => a.id === audioId);
        if (audioToEdit) {
            return <EditQuiz 
                audio={audioToEdit}
                onSave={(quizzes) => handleUpdateQuizzes(audioId, quizzes)}
                onBack={() => { setCurrentPath('/library'); setIsDetailOpen(true); }}
                isPlayerVisible={!!currentTrack}
            />
        } else {
           // Fallback if audio not found
           return <div className="p-8">Audio not found</div>;
        }
    }
    if (currentPath === '/folders') {
        return <FolderList 
            folders={folders}
            onCreateFolder={createFolder}
            onNavigate={handleNavigate}
         />;
    }
    if (currentPath.startsWith('/folders/')) {
        const folderId = currentPath.split('/')[2];
        return <FolderDetail 
            folders={folders}
            audios={audios}
            folderId={folderId}
            onPlay={handlePlay}
            onRemoveFromFolder={removeAudioFromFolder}
            onUpdateFolder={updateFolder}
            onNavigate={handleNavigate}
            onDelete={handleDeleteAudio}
            onMove={handleMoveAudio}
            onEdit={(track) => setCurrentPath(`/edit-audio/${track.id}`)}
         />;
    }
    return <Home user={MOCK_USER} stats={stats} recentAudios={audios.slice(0, 3)} onPlay={handlePlay} onNavigate={handleNavigate} />;
  };

  if (!isAuthenticated) {
     return <LoginPage onLogin={() => { setIsAuthenticated(true); setCurrentPath('/home'); }} />;
  }

  return (
   <Layout user={MOCK_USER} stats={stats} currentPath={currentPath} onNavigate={handleNavigate} onLogout={handleLogout}>
   <div className="relative min-h-full">
      {renderContent()}

      {/* Level Up Modal */}
      {showLevelUp && (
         <LevelUpModal level={stats.level} onClose={() => setShowLevelUp(false)} />
      )}

      {/* EXP Animation Pop-up */}
      {expAnimation && (
          <div key={expAnimation.id} className="fixed top-1/2 left-1/2 z-[200] pointer-events-none animate-float-exp">
              <div className="text-4xl md:text-6xl font-extrabold text-yellow-400 drop-shadow-lg flex items-center gap-2" style={{textShadow: '0 2px 0 #b45309'}}>
                  +{expAnimation.amount} EXP
              </div>
          </div>
      )}

      {/* Audio Detail (overlay) */}
      {isDetailOpen && currentTrack && !currentPath.startsWith('/edit-quiz/') && !currentPath.startsWith('/edit-audio/') && (
         <div className="fixed top-16 left-0 right-0 bottom-0 z-30 bg-jlt-cream overflow-hidden animate-slide-up flex flex-col pb-28 md:pb-24">
         <AudioDetail
            track={currentTrack}
            onBack={() => setIsDetailOpen(false)}
            onPlay={handleTogglePlay}
            onPause={() => setIsPlaying(false)}
            isPlaying={isPlaying}
            onEditQuiz={() => {
               setIsDetailOpen(false);
               setCurrentPath(`/edit-quiz/${currentTrack.id}`);
            }}
            onEditAudio={() => {
                setIsDetailOpen(false);
                setCurrentPath(`/edit-audio/${currentTrack.id}`);
             }}
            onUpdateTrack={handleUpdateAudio}
            onMistake={handleAddMistake}
            onCorrectAnswer={() => handleCorrectAnswer(false)}
         />
         </div>
      )}

      {/* Persistent MiniPlayer */}
      <MiniPlayer
         currentTrack={currentTrack}
         isPlaying={isPlaying}
         onPlayPause={handleTogglePlay}
         onNext={handleNext}
         onPrev={handlePrev}
         onExpand={() => setIsDetailOpen(true)}
         onToggleFavorite={toggleFavorite}
      />
   </div>
   </Layout>
  );
};

// Inline Simple Login for file economy
const LoginPage: React.FC<{ onLogin: () => void }> = ({ onLogin }) => (
  <div className="min-h-screen bg-jlt-cream flex items-center justify-center p-4">
     <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-brand-100">
        <div className="flex items-center justify-center gap-3 mb-8">
           <div className="w-10 h-10 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md">J</div>
           <h1 className="text-2xl font-extrabold text-brand-900">JLT</h1>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-4">
           <div>
              <label className="block text-brand-700 text-sm font-bold mb-1">Email</label>
              <input type="email" defaultValue="student@example.com" className="w-full bg-brand-50 border border-brand-200 rounded-lg p-3 text-brand-900 focus:border-brand-500 focus:bg-white focus:outline-none transition-colors" />
           </div>
           <div>
              <label className="block text-brand-700 text-sm font-bold mb-1">Password</label>
              <input type="password" defaultValue="password" className="w-full bg-brand-50 border border-brand-200 rounded-lg p-3 text-brand-900 focus:border-brand-500 focus:bg-white focus:outline-none transition-colors" />
           </div>
           <button type="submit" className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-lg transition-all shadow-md hover:shadow-lg">
              Start Learning
           </button>
        </form>
        <p className="text-center text-brand-700/70 text-sm mt-6">Don't have an account? <span className="text-brand-500 font-bold cursor-pointer">Sign up</span></p>
     </div>
  </div>
);

export default App;
