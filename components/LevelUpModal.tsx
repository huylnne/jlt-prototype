import React from 'react';
import { Trophy, Sparkles, X } from 'lucide-react';

interface LevelUpModalProps {
  level: number;
  onClose: () => void;
}

const LevelUpModal: React.FC<LevelUpModalProps> = ({ level, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-900/80 backdrop-blur-sm animate-fade-in p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center relative border-4 border-jlt-peach overflow-hidden">
        
        {/* Background effects */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-50 to-transparent opacity-50 pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="w-24 h-24 mx-auto bg-jlt-peach rounded-full flex items-center justify-center mb-6 shadow-lg shadow-orange-200 animate-bounce">
             <Trophy size={48} className="text-orange-600" strokeWidth={2.5} />
          </div>

          <h2 className="text-3xl font-extrabold text-brand-900 mb-2">Level Up!</h2>
          <p className="text-brand-500 font-bold mb-6">You've reached Level <span className="text-4xl text-brand-600 block mt-2">{level}</span></p>
          
          <div className="bg-brand-100 rounded-xl p-4 mb-6 border border-brand-200">
             <div className="flex items-center justify-center gap-2 text-brand-700 font-bold">
                <Sparkles size={20} className="text-purple-500" />
                <span>New Badges Unlocked!</span>
             </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            Awesome!
          </button>
        </div>

        {/* Confetti placeholders (CSS animation could be added here) */}
        <div className="absolute top-10 left-10 text-yellow-400 animate-spin">✨</div>
        <div className="absolute bottom-10 right-10 text-purple-400 animate-pulse">✨</div>
      </div>
    </div>
  );
};

export default LevelUpModal;