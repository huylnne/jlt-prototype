
import React, { useState } from 'react';
import { AudioTrack, Folder } from '../types';
import { ArrowLeft, Save, UploadCloud, ChevronRight } from 'lucide-react';

interface EditAudioProps {
  audio: AudioTrack;
  folders: Folder[];
  onSave: (updatedAudio: AudioTrack) => void;
  onCancel: () => void;
  isPlayerVisible?: boolean;
}

const EditAudio: React.FC<EditAudioProps> = ({ audio, folders, onSave, onCancel, isPlayerVisible = false }) => {
  // Form State initialized with audio data
  const [title, setTitle] = useState(audio.title);
  const [folderId, setFolderId] = useState(audio.folderId);
  const [script, setScript] = useState(audio.script);
  
  // File state (optional replacement)
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSave = () => {
    if (!title || !folderId) {
       alert("Please fill in Title and Select a Folder.");
       return;
    }

    // If a new file is uploaded, we would update the URL, otherwise keep existing
    const updatedUrl = file ? URL.createObjectURL(file) : audio.url;

    const updatedAudio: AudioTrack = {
      ...audio,
      title,
      folderId,
      script,
      url: updatedUrl
    };

    onSave(updatedAudio);
  };

  return (
    <div className={`p-4 md:p-8 max-w-5xl mx-auto animate-fade-in ${isPlayerVisible ? 'pb-56' : 'pb-32'}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
            <button onClick={onCancel} className="flex items-center gap-2 text-brand-600 hover:text-brand-900 font-bold transition-colors">
            <ArrowLeft size={20} strokeWidth={2.5} /> Cancel
            </button>
        </div>
        
        <h1 className="text-2xl font-extrabold text-brand-900">
            Edit Audio
        </h1>
        
        <div className="w-20"></div>
      </div>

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
                                <p className="text-brand-700 font-bold">Click to replace current audio</p>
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
                        className="w-full h-64 bg-white border border-brand-200 rounded-xl p-4 text-brand-900 focus:border-brand-500 focus:bg-white focus:outline-none transition-colors resize-none font-medium leading-relaxed"
                    />
                </div>
            </div>
      </div>

      {/* Footer Action */}
      <div
        className={`fixed left-0 right-0 md:left-64 bg-white/90 backdrop-blur border-t border-brand-100 p-4 pb-6 z-20 transition-all duration-300 ${
          isPlayerVisible ? 'bottom-20' : 'bottom-0'
        }`}
      >
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="text-sm text-brand-500 font-bold">
            Editing: {audio.title}
          </div>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="px-6 py-3 rounded-xl font-bold text-brand-500 hover:bg-brand-50 transition-colors"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="bg-brand-900 hover:bg-brand-800 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-brand-900/30 flex items-center gap-2 transform active:scale-95 transition-all"
            >
              <Save size={20} />
              Save Changes
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default EditAudio;
