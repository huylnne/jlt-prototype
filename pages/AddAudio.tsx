
import React, { useState } from 'react';
import { AudioTrack, Folder, Quiz, AudioStatus, QuizType } from '../types';
import { ArrowLeft, UploadCloud, Plus, Sparkles, Trash2, CheckCircle, Save, ChevronRight, ArrowRight, X, HelpCircle } from 'lucide-react';
import { generateQuizFromScript } from '../services/geminiService';

interface AddAudioProps {
  folders: Folder[];
  onSave: (newAudio: AudioTrack) => void;
  onCancel: () => void;
  isPlayerVisible?: boolean;
}

const AddAudio: React.FC<AddAudioProps> = ({ folders, onSave, onCancel, isPlayerVisible = false }) => {
  const [step, setStep] = useState<1 | 2>(1);

  // Form State
  const [title, setTitle] = useState('');
  const [folderId, setFolderId] = useState(folders[0]?.id || '');
  const [script, setScript] = useState('');
  const [file, setFile] = useState<File | null>(null);
  
  // Quiz State
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [showManualQuizForm, setShowManualQuizForm] = useState(false);

  // Manual Quiz Form State
  const [manualQuestion, setManualQuestion] = useState('');
  const [manualOptions, setManualOptions] = useState(['', '', '', '']);
  const [manualCorrect, setManualCorrect] = useState(0);
  const [manualExplanation, setManualExplanation] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleGenerateAIQuiz = async () => {
    if (!script || script.length < 50) {
      alert("Please enter a longer script to generate a quiz.");
      return;
    }
    setIsGeneratingQuiz(true);
    try {
      const generatedQuizzes = await generateQuizFromScript(script, 3);
      setQuizzes(prev => [...prev, ...generatedQuizzes]);
    } catch (error) {
      console.error("Failed to generate quiz", error);
      alert("Failed to generate quiz. Please try again.");
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleAddManualQuiz = () => {
    if (!manualQuestion || manualOptions.some(opt => !opt)) {
      alert("Please fill in the question and all options.");
      return;
    }
    
    const newQuiz: Quiz = {
      id: `manual_${Date.now()}`,
      question: manualQuestion,
      options: [...manualOptions],
      correctAnswer: manualCorrect,
      explanation: manualExplanation || "No explanation provided.",
      type: QuizType.MULTIPLE_CHOICE
    };

    setQuizzes(prev => [...prev, newQuiz]);
    
    // Reset form
    setManualQuestion('');
    setManualOptions(['', '', '', '']);
    setManualCorrect(0);
    setManualExplanation('');
    setShowManualQuizForm(false);
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...manualOptions];
    newOptions[index] = value;
    setManualOptions(newOptions);
  };

  const handleRemoveQuiz = (id: string) => {
    setQuizzes(prev => prev.filter(q => q.id !== id));
  };

  const handleNext = () => {
    if (!title || !folderId || !file) {
       alert("Please fill in Title, Select a Folder, and upload a File.");
       return;
    }
    setStep(2);
  };

  const handleSave = () => {
    // Create URL for the file (mock upload)
    const audioUrl = file ? URL.createObjectURL(file) : '';
    const mockDuration = 120; 

    const newAudio: AudioTrack = {
      id: `audio_${Date.now()}`,
      title,
      url: audioUrl,
      duration: mockDuration,
      folderId,
      status: AudioStatus.NEW,
      isFavorite: false,
      playCount: 0,
      script: script || "No script provided.",
      quizzes: quizzes
    };

    onSave(newAudio);
  };

  return (
    <div className={`p-4 md:p-8 max-w-5xl mx-auto animate-fade-in ${isPlayerVisible ? 'pb-56' : 'pb-32'}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
            <button onClick={step === 1 ? onCancel : () => setStep(1)} className="flex items-center gap-2 text-brand-600 hover:text-brand-900 font-bold transition-colors">
            <ArrowLeft size={20} strokeWidth={2.5} /> {step === 1 ? 'Cancel' : 'Back'}
            </button>
        </div>
        
        <h1 className="text-2xl font-extrabold text-brand-900">
            {step === 1 ? 'Add New Audio' : 'Manage Quizzes'}
        </h1>
        
        <div className="w-20 text-right text-sm font-bold text-brand-400">
            Step {step} of 2
        </div>
      </div>

      {/* Step 1: Audio Details */}
      {step === 1 && (
        <div className="max-w-3xl mx-auto space-y-6">
            {/* 1. Audio Details */}
            <div className="bg-white p-8 rounded-3xl border border-brand-200 shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-brand-900 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 text-lg shadow-inner">1</div>
                    Audio Details
                </h3>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-brand-700 text-sm font-bold mb-2">Title</label>
                        <input 
                            type="text" 
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g., Daily Conversation Unit 1"
                            className="w-full bg-white border border-brand-200 rounded-xl p-4 text-brand-900 focus:border-brand-500 focus:bg-white focus:outline-none transition-colors font-medium placeholder-brand-300"
                        />
                    </div>

                    <div>
                        <label className="block text-brand-700 text-sm font-bold mb-2">Folder</label>
                        <div className="relative">
                            <select 
                                value={folderId}
                                onChange={(e) => setFolderId(e.target.value)}
                                className="w-full bg-white border border-brand-200 rounded-xl p-4 text-brand-900 focus:border-brand-500 focus:bg-white focus:outline-none transition-colors appearance-none font-medium"
                            >
                                <option value="" disabled>Select a folder</option>
                                {folders.map(f => (
                                <option key={f.id} value={f.id}>{f.name}</option>
                                ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-400">
                                <ChevronRight size={20} className="rotate-90" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-brand-700 text-sm font-bold mb-2">Audio File</label>
                        <div className="border-2 border-dashed border-brand-300/50 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-brand-50 hover:border-brand-400 transition-all cursor-pointer relative group bg-brand-50/30">
                            <input type="file" accept="audio/*" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                            <div className="w-16 h-16 bg-white text-brand-500 rounded-full flex items-center justify-center mb-4 shadow-sm border border-brand-100 group-hover:scale-110 transition-transform">
                                <UploadCloud size={28} />
                            </div>
                            {file ? (
                            <div>
                                <p className="text-brand-900 font-bold text-lg">{file.name}</p>
                                <p className="text-brand-500 font-medium text-sm">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            ) : (
                            <div>
                                <p className="text-brand-700 font-bold">Click to upload or drag and drop</p>
                                <p className="text-brand-400 text-sm mt-1">MP3, WAV, M4A</p>
                            </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Script */}
            <div className="bg-white p-8 rounded-3xl border border-brand-200 shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-brand-900 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 text-lg shadow-inner">2</div>
                    Script & Transcript
                </h3>
                <div>
                    <label className="block text-brand-700 text-sm font-bold mb-2">Script Content</label>
                    <textarea 
                        value={script}
                        onChange={(e) => setScript(e.target.value)}
                        placeholder="Paste the audio script here for AI features and reading..."
                        className="w-full h-64 bg-white border border-brand-200 rounded-xl p-4 text-brand-900 focus:border-brand-500 focus:bg-white focus:outline-none transition-colors resize-none font-medium leading-relaxed"
                    />
                </div>
            </div>
        </div>
      )}

      {/* Step 2: Quizzes */}
      {step === 2 && (
        <div className="max-w-3xl mx-auto">
            <div className="bg-white p-8 rounded-3xl border border-brand-200 shadow-sm flex flex-col min-h-[600px]">
                <h3 className="text-xl font-bold text-brand-900 flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-jlt-peach text-orange-800 flex items-center justify-center text-lg shadow-inner">3</div>
                    Quizzes
                </h3>

                {/* Quiz Actions */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <button 
                    onClick={handleGenerateAIQuiz}
                    disabled={isGeneratingQuiz}
                    className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white py-6 px-4 rounded-2xl font-bold flex flex-col items-center justify-center gap-2 transition-all shadow-lg hover:shadow-purple-500/30 transform hover:-translate-y-1"
                    >
                        {isGeneratingQuiz ? <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full"/> : <Sparkles size={28} />}
                        <span className="text-lg">AI Generate</span>
                    </button>
                    <button 
                    onClick={() => setShowManualQuizForm(true)}
                    className="bg-brand-50 hover:bg-brand-100 border-2 border-brand-200 text-brand-700 py-6 px-4 rounded-2xl font-bold flex flex-col items-center justify-center gap-2 transition-all hover:-translate-y-1"
                    >
                        <Plus size={28} />
                        <span className="text-lg">Add Manual</span>
                    </button>
                </div>

                {/* Manual Form */}
                {showManualQuizForm && (
                    <div className="bg-brand-50 p-6 rounded-2xl border border-brand-200 mb-6 shadow-inner">
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="font-bold text-brand-900">New Question</h4>
                            <button onClick={() => setShowManualQuizForm(false)} className="text-brand-400 hover:text-rose-500">
                                <X size={20}/>
                            </button>
                        </div>
                        
                        <div className="space-y-3">
                            <input 
                                className="w-full p-3 rounded-xl border border-brand-200 bg-white text-brand-900 focus:border-brand-500 outline-none" 
                                placeholder="Question..." 
                                value={manualQuestion}
                                onChange={(e) => setManualQuestion(e.target.value)}
                            />
                            <div className="space-y-2 pl-2 border-l-2 border-brand-200">
                                {manualOptions.map((opt, idx) => (
                                    <div key={idx} className="flex gap-3 items-center">
                                        <div className="relative flex items-center">
                                            <input 
                                                type="radio" 
                                                name="correct" 
                                                checked={manualCorrect === idx} 
                                                onChange={() => setManualCorrect(idx)}
                                                className="w-5 h-5 accent-brand-500 cursor-pointer"
                                            />
                                        </div>
                                        <input 
                                            className={`flex-1 p-2 rounded-lg border ${manualCorrect === idx ? 'border-brand-500' : 'border-brand-200'} bg-white text-sm outline-none transition-colors`} 
                                            placeholder={`Option ${idx + 1}`}
                                            value={opt}
                                            onChange={(e) => handleOptionChange(idx, e.target.value)}
                                        />
                                    </div>
                                ))}
                            </div>
                            <textarea
                                className="w-full p-3 rounded-xl border border-brand-200 bg-white text-brand-900 focus:border-brand-500 outline-none text-sm"
                                placeholder="Explanation (Optional)"
                                value={manualExplanation}
                                onChange={(e) => setManualExplanation(e.target.value)}
                                rows={2}
                            />
                            <div className="flex justify-end pt-2">
                                <button 
                                    onClick={handleAddManualQuiz} 
                                    className="bg-brand-900 text-white font-bold px-6 py-2 rounded-lg hover:bg-brand-800 transition-colors shadow-md"
                                >
                                    Add Question
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Quiz List */}
                <div className="space-y-4">
                    {quizzes.length === 0 && !showManualQuizForm ? (
                        <div className="flex flex-col items-center justify-center h-48 text-brand-300 border-2 border-dashed border-brand-100 rounded-2xl bg-brand-50/30">
                            <HelpCircle size={40} className="mb-2 opacity-50"/>
                            <p className="font-medium">No quizzes added yet.</p>
                            <p className="text-sm">Generate with AI or add manually.</p>
                        </div>
                    ) : (
                        quizzes.map((q, idx) => (
                        <div key={q.id} className="bg-white p-5 rounded-2xl border border-brand-100 shadow-sm relative group hover:border-brand-300 transition-all">
                            <button 
                                onClick={() => handleRemoveQuiz(q.id)}
                                className="absolute top-4 right-4 text-brand-300 hover:text-rose-500 hover:bg-rose-50 p-1.5 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                            >
                                <Trash2 size={18} />
                            </button>
                            <div className="font-bold text-brand-900 mb-3 pr-8">
                                <span className="bg-brand-100 text-brand-700 px-2 py-0.5 rounded-md text-xs mr-2">Q{idx+1}</span>
                                {q.question}
                            </div>
                            <div className="space-y-1 pl-2">
                                {q.options.map((opt, optIdx) => (
                                    <div key={optIdx} className={`text-sm flex items-center gap-2 ${optIdx === q.correctAnswer ? 'text-green-600 font-bold' : 'text-brand-500'}`}>
                                        {optIdx === q.correctAnswer ? <CheckCircle size={14} /> : <div className="w-3.5"/>}
                                        {opt}
                                    </div>
                                ))}
                            </div>
                        </div>
                        ))
                    )}
                </div>
            </div>
        </div>
      )}

      {/* Footer Action */}
      <div className={`fixed left-0 right-0 md:left-64 bg-white/90 backdrop-blur border-t border-brand-100 p-4 z-20 transition-all duration-300 ${isPlayerVisible ? 'bottom-20' : 'bottom-0'}`}>
         <div className="max-w-5xl mx-auto flex justify-between items-center">
            <div className="text-sm text-brand-500 font-bold">
               {step === 2 ? `${quizzes.length} Quizzes added` : 'Step 1: Audio Information'}
            </div>
            <div className="flex gap-3">
               {step === 1 ? (
                 <>
                    <button onClick={onCancel} className="px-6 py-3 rounded-xl font-bold text-brand-500 hover:bg-brand-50 transition-colors">
                        Cancel
                    </button>
                    <button 
                        onClick={handleNext}
                        className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-500/30 flex items-center gap-2 transform active:scale-95 transition-all"
                    >
                        Next Step <ArrowRight size={20} />
                    </button>
                 </>
               ) : (
                 <>
                    <button onClick={() => setStep(1)} className="px-6 py-3 rounded-xl font-bold text-brand-500 hover:bg-brand-50 transition-colors">
                        Back
                    </button>
                    <button 
                        onClick={handleSave}
                        className="bg-brand-900 hover:bg-brand-800 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-900/30 flex items-center gap-2 transform active:scale-95 transition-all"
                    >
                        <Save size={20} />
                        Save Audio
                    </button>
                 </>
               )}
            </div>
         </div>
      </div>
    </div>
  );
};

export default AddAudio;
