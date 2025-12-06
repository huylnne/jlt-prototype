import React, { useState, useEffect } from 'react';
import { AudioTrack, Mistake, Quiz } from '../types';
import { ArrowLeft, Play, CheckCircle, XCircle, Sparkles, ArrowRight, RotateCcw, Music, HelpCircle } from 'lucide-react';

interface ReviewMistakesProps {
  mistakes: Mistake[];
  audios: AudioTrack[];
  onPlayAudio: (track: AudioTrack) => void;
  onCorrect: (mistake: Mistake) => void;
  onWrong: (mistake: Mistake) => void;
  onBack: () => void;
  isPlaying: boolean;
  currentTrackId: string | undefined;
  onPause: () => void;
}

const ReviewMistakes: React.FC<ReviewMistakesProps> = ({ 
  mistakes, 
  audios, 
  onPlayAudio, 
  onCorrect, 
  onWrong, 
  onBack,
  isPlaying,
  currentTrackId,
  onPause
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answerStatus, setAnswerStatus] = useState<'correct' | 'wrong' | null>(null);
  const [currentMistake, setCurrentMistake] = useState<Mistake | null>(null);

  useEffect(() => {
    if (mistakes.length > 0) {
      setCurrentMistake(mistakes[0]);
      // Reset state when moving to next mistake
      setSelectedOption(null);
      setAnswerStatus(null);
    } else {
      setCurrentMistake(null);
    }
  }, [mistakes]);

  if (mistakes.length === 0) {
    return (
      <div className="p-8 max-w-3xl mx-auto text-center h-full flex flex-col items-center justify-center pb-32 animate-fade-in">
        <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 shadow-sm border border-green-200">
           <CheckCircle size={64} />
        </div>
        <h2 className="text-3xl font-extrabold text-brand-900 mb-3">All caught up!</h2>
        <p className="text-brand-500 text-lg mb-8">You've reviewed all your mistakes. Great job!</p>
        <button 
          onClick={onBack}
          className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Find associated data
  const audio = currentMistake ? audios.find(a => a.id === currentMistake.audioId) : null;
  const quiz = audio && currentMistake ? audio.quizzes.find(q => q.id === currentMistake.quizId) : null;

  if (!audio || !quiz) {
     // Handle data inconsistency by skipping this mistake
     if(currentMistake) onCorrect(currentMistake); 
     return <div className="p-8 text-center">Loading next...</div>;
  }

  const handleOptionClick = (idx: number) => {
      if (answerStatus !== null) return;
      setSelectedOption(idx);
      if (idx === quiz.correctAnswer) {
          setAnswerStatus('correct');
      } else {
          setAnswerStatus('wrong');
      }
  };

  const handleNext = () => {
      if (!currentMistake) return;
      if (answerStatus === 'correct') {
          onCorrect(currentMistake);
      } else {
          onWrong(currentMistake);
      }
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto pb-40 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
         <button onClick={onBack} className="flex items-center gap-2 text-brand-600 hover:text-brand-900 font-bold transition-colors">
            <ArrowLeft size={20} strokeWidth={2.5} /> Back
         </button>
         <div className="flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-bold text-sm border border-orange-200">
            <RotateCcw size={16} />
            <span>{mistakes.length} Remaining</span>
         </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-brand-200 overflow-hidden flex flex-col">
         {/* Audio Context Header */}
         <div className="bg-brand-50 p-6 border-b border-brand-100 flex flex-col md:flex-row justify-between items-center gap-4">
             <div className="flex items-center gap-4 flex-1 min-w-0">
                 <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-300 shadow-sm border border-brand-100 shrink-0">
                    <Music size={24} />
                 </div>
                 <div className="min-w-0">
                     <p className="text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Reviewing from</p>
                     <h3 className="text-brand-900 font-bold text-lg truncate">{audio.title}</h3>
                 </div>
             </div>
             
             <button 
               onClick={() => {
                   if (currentTrackId === audio.id && isPlaying) {
                       onPause();
                   } else {
                       onPlayAudio(audio);
                   }
               }}
               className={`px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all shadow-sm ${
                   currentTrackId === audio.id && isPlaying 
                   ? 'bg-brand-200 text-brand-800' 
                   : 'bg-brand-500 text-white hover:bg-brand-600'
               }`}
             >
                 {currentTrackId === audio.id && isPlaying ? (
                     <>Pause Audio</>
                 ) : (
                     <><Play size={18} fill="currentColor"/> Listen to Context</>
                 )}
             </button>
         </div>

         {/* Quiz Content */}
         <div className="p-6 md:p-10">
             <div className="text-center mb-8">
                 <span className="inline-block bg-brand-100 text-brand-600 px-3 py-1 rounded-full text-xs font-bold mb-4 border border-brand-200">
                    Review Question
                 </span>
                 <h3 className="text-2xl font-bold text-brand-900 leading-snug">{quiz.question}</h3>
             </div>

             <div className="space-y-3">
                {quiz.options.map((opt, idx) => (
                    <button
                        key={idx}
                        disabled={answerStatus !== null}
                        onClick={() => handleOptionClick(idx)}
                        className={`w-full text-left p-5 rounded-2xl border-2 font-bold transition-all flex items-center justify-between group ${
                            selectedOption === idx 
                            ? answerStatus === 'correct' 
                                ? 'bg-green-50 border-green-500 text-green-800' 
                                : 'bg-rose-50 border-rose-500 text-rose-800'
                            : 'bg-white border-brand-100 text-brand-700 hover:border-brand-300 hover:bg-brand-50'
                        }`}
                    >
                        <span className="text-lg">{opt}</span>
                        {selectedOption === idx && (
                            answerStatus === 'correct' ? <CheckCircle size={24} className="text-green-600" /> : <XCircle size={24} className="text-rose-500" />
                        )}
                        {selectedOption !== idx && <div className="w-6 h-6 rounded-full border-2 border-brand-200 group-hover:border-brand-400" />}
                    </button>
                ))}
             </div>

             {answerStatus && (
                <div className="animate-slide-up mt-8 p-6 bg-brand-50 rounded-2xl border border-brand-200 shadow-sm">
                    <h4 className="font-bold text-brand-900 flex items-center gap-2 mb-2">
                        <Sparkles size={18} className="text-purple-500"/> 
                        {answerStatus === 'correct' ? 'Correct!' : 'Explanation'}
                    </h4>
                    <p className="text-brand-700 leading-relaxed mb-6">{quiz.explanation}</p>
                    
                    <div className="flex justify-end">
                        <button 
                            onClick={handleNext} 
                            className={`px-8 py-3 rounded-xl font-bold shadow-lg flex items-center gap-2 transition-colors ${
                                answerStatus === 'correct' 
                                ? 'bg-green-600 hover:bg-green-700 text-white' 
                                : 'bg-brand-900 hover:bg-brand-800 text-white'
                            }`}
                        >
                            {answerStatus === 'correct' ? 'Remove & Next' : 'Try Later'} <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default ReviewMistakes;
