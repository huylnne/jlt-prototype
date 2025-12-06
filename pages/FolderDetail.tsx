
import React, { useState, useEffect } from 'react';
import { Folder, AudioTrack } from '../types';
import { ArrowLeft, Play, Share2, Settings, Folder as FolderIcon, MoreVertical, Trash2, PlusCircle, X, Globe, Lock, Copy, Check, UserPlus, Pencil, FolderInput, MinusCircle } from 'lucide-react';

interface FolderDetailProps {
  folders: Folder[];
  audios: AudioTrack[];
  folderId: string;
  onPlay: (track: AudioTrack) => void;
  onRemoveFromFolder: (audioId: string, folderId: string) => void;
  onUpdateFolder: (folderId: string, updates: Partial<Folder>) => void;
  onNavigate: (path: string) => void;
  onDelete: (id: string) => void;
  onMove: (id: string, folderId: string) => void;
  onEdit: (track: AudioTrack) => void;
}

const FolderDetail: React.FC<FolderDetailProps> = ({ 
  folders, 
  audios, 
  folderId, 
  onPlay, 
  onRemoveFromFolder, 
  onUpdateFolder, 
  onNavigate,
  onDelete,
  onMove,
  onEdit
}) => {
  const id = folderId;
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Menu State with Position
  const [menuState, setMenuState] = useState<{ id: string; x: number; y: number } | null>(null);

  // Move Modal State
  const [moveModalOpen, setMoveModalOpen] = useState(false);
  const [audioToMove, setAudioToMove] = useState<AudioTrack | null>(null);

  const folder = folders.find(f => f.id === id);
  const folderAudios = audios.filter(a => a.folderId === id);

  // Close menu on click outside or scroll
  useEffect(() => {
    const closeMenu = () => setMenuState(null);
    window.addEventListener('click', closeMenu);
    window.addEventListener('scroll', closeMenu, true); // Close on scroll
    return () => {
        window.removeEventListener('click', closeMenu);
        window.removeEventListener('scroll', closeMenu, true);
    };
  }, []);

  const handleActionClick = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    action();
    setMenuState(null);
  };

  const handleContextMenu = (e: React.MouseEvent, audioId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setMenuState({
        id: audioId,
        x: e.clientX,
        y: e.clientY
    });
  };

  const handleMenuButtonClick = (e: React.MouseEvent, audioId: string) => {
    e.stopPropagation();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    // Position bottom-left relative to button, ensuring it stays on screen
    setMenuState({
        id: audioId,
        x: rect.right - 220, // Align right edge roughly
        y: rect.bottom + 5
    });
  };

  const openMoveModal = (audio: AudioTrack) => {
    setAudioToMove(audio);
    setMoveModalOpen(true);
  };

  if (!folder) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl text-brand-400 font-bold">Folder not found</h2>
        <button onClick={() => onNavigate('/folders')} className="text-brand-600 mt-4 hover:underline font-bold">Return to Folders</button>
      </div>
    );
  }

  const activeAudio = menuState ? audios.find(a => a.id === menuState.id) : null;

  return (
    <div className="p-0 md:p-8 pb-24 max-w-7xl mx-auto animate-fade-in">
      {/* Move Modal */}
      {moveModalOpen && audioToMove && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm animate-fade-in" onClick={() => setMoveModalOpen(false)}>
              <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md m-4 border border-brand-200" onClick={e => e.stopPropagation()}>
                  <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-lg text-brand-900">Move "{audioToMove.title}" to...</h3>
                      <button onClick={() => setMoveModalOpen(false)} className="p-1 hover:bg-brand-50 rounded-full"><X size={20} className="text-brand-400"/></button>
                  </div>
                  <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      {folders.map(f => (
                          <button
                            key={f.id}
                            onClick={() => {
                                onMove(audioToMove.id, f.id);
                                setMoveModalOpen(false);
                            }}
                            disabled={f.id === audioToMove.folderId}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors ${
                                f.id === audioToMove.folderId 
                                ? 'bg-brand-50 text-brand-300 cursor-default' 
                                : 'hover:bg-brand-50 text-brand-700 hover:text-brand-900'
                            }`}
                          >
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${f.id === audioToMove.folderId ? 'bg-brand-100' : 'bg-brand-100 text-brand-600'}`}>
                                  <FolderIcon size={20} fill="currentColor" />
                              </div>
                              <span className="font-bold">{f.name}</span>
                              {f.id === audioToMove.folderId && <span className="ml-auto text-xs font-bold">Current</span>}
                          </button>
                      ))}
                  </div>
              </div>
          </div>
      )}

      {/* Share Modal */}
      {isShareModalOpen && (
        <ShareModal 
          folder={folder} 
          onClose={() => setIsShareModalOpen(false)} 
          onUpdate={(updates) => onUpdateFolder(folder.id, updates)}
        />
      )}

      {/* Context Menu (Global Fixed Position) */}
      {menuState && activeAudio && (
         <div 
            className="fixed bg-white rounded-xl shadow-2xl border border-brand-100 z-[100] w-56 overflow-hidden animate-fade-in"
            style={{ top: Math.min(menuState.y, window.innerHeight - 250), left: Math.min(menuState.x, window.innerWidth - 230) }}
            onClick={(e) => e.stopPropagation()}
         >
             <button 
                onClick={(e) => handleActionClick(e, () => onEdit(activeAudio))}
                className="w-full px-4 py-3 text-left text-brand-700 hover:bg-brand-50 hover:text-brand-900 flex items-center gap-3 font-bold text-sm"
             >
                 <Pencil size={16} /> Edit Audio
             </button>
             <button 
                onClick={(e) => handleActionClick(e, () => openMoveModal(activeAudio))}
                className="w-full px-4 py-3 text-left text-brand-700 hover:bg-brand-50 hover:text-brand-900 flex items-center gap-3 font-bold text-sm"
             >
                 <FolderInput size={16} /> Move to Folder
             </button>
             <button 
                onClick={(e) => handleActionClick(e, () => onRemoveFromFolder(activeAudio.id, folder.id))}
                className="w-full px-4 py-3 text-left text-brand-700 hover:bg-brand-50 hover:text-brand-900 flex items-center gap-3 font-bold text-sm"
             >
                 <MinusCircle size={16} /> Remove from Folder
             </button>
             <div className="h-px bg-brand-100 mx-2"></div>
             <button 
                onClick={(e) => handleActionClick(e, () => {
                    if(window.confirm('Are you sure you want to delete this audio permanently?')) {
                        onDelete(activeAudio.id);
                    }
                })}
                className="w-full px-4 py-3 text-left text-rose-500 hover:bg-rose-50 hover:text-rose-700 flex items-center gap-3 font-bold text-sm"
             >
                 <Trash2 size={16} /> Delete Permanently
             </button>
         </div>
      )}

      {/* Header Section */}
      <div className="bg-brand-100 md:rounded-3xl p-6 md:p-10 mb-6 shadow-sm border-b md:border border-brand-200">
        <button onClick={() => onNavigate('/folders')} className="flex items-center gap-2 text-brand-500 hover:text-brand-800 mb-6 transition-colors text-sm font-bold">
           <ArrowLeft size={20} strokeWidth={2.5} /> Back to Folders
        </button>

        <div className="flex flex-col md:flex-row gap-6 md:items-end">
           <div className="w-32 h-32 md:w-48 md:h-48 bg-brand-50 rounded-3xl shadow-inner flex items-center justify-center text-brand-200">
              <FolderIcon size={80} fill="currentColor" />
           </div>
           
           <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                 <span className="text-xs font-bold tracking-wider text-brand-500 uppercase flex items-center gap-1 bg-white px-2 py-1 rounded-full shadow-sm">
                    {folder.isPublic ? <Globe size={12} /> : <Lock size={12} />}
                    {folder.isPublic ? 'Public Folder' : 'Private Folder'}
                 </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-brand-900 mb-4">{folder.name}</h1>
              <p className="text-brand-600 text-sm mb-6 font-medium">{folderAudios.length} tracks • Created by You</p>
              
              <div className="flex items-center gap-3">
                 {folderAudios.length > 0 && (
                   <button 
                     onClick={() => onPlay(folderAudios[0])}
                     className="bg-brand-500 hover:bg-brand-600 text-white rounded-full px-8 py-3 font-bold shadow-lg shadow-brand-500/30 flex items-center gap-2 transition-transform hover:scale-105"
                   >
                      <Play fill="currentColor" size={20} /> Play All
                   </button>
                 )}
                 <button 
                   onClick={() => setIsShareModalOpen(true)}
                   className="p-3 rounded-full border-2 border-brand-200 text-brand-500 hover:bg-white transition-colors bg-brand-50" 
                   title="Share Folder"
                 >
                    <Share2 size={20} />
                 </button>
                 <button className="p-3 rounded-full border-2 border-brand-200 text-brand-500 hover:bg-white transition-colors bg-brand-50" title="Folder Settings">
                    <Settings size={20} />
                 </button>
              </div>
           </div>
        </div>
      </div>

      {/* Track List */}
      <div className="px-4 md:px-0">
         <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-lg font-bold text-brand-900">Tracks</h3>
            <button className="text-brand-600 hover:text-brand-800 text-sm font-bold flex items-center gap-1">
               <PlusCircle size={18} /> Add Audio
            </button>
         </div>

         <div className="bg-white rounded-2xl overflow-hidden min-h-[200px] border border-brand-100 shadow-sm">
            {folderAudios.length === 0 ? (
               <div className="flex flex-col items-center justify-center py-12 text-brand-300">
                  <FolderIcon size={48} className="mb-4 opacity-20" />
                  <p>This folder is empty.</p>
                  <button className="mt-4 text-brand-500 hover:underline font-bold">Browse Library to add tracks</button>
               </div>
            ) : (
               <table className="w-full text-left border-collapse">
                  <thead className="text-brand-400 text-xs border-b border-brand-100 uppercase font-bold hidden md:table-header-group">
                     <tr>
                        <th className="p-4 w-12 text-center">#</th>
                        <th className="p-4">Title</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Duration</th>
                        <th className="p-4 w-12"></th>
                     </tr>
                  </thead>
                  <tbody>
                     {folderAudios.map((audio, idx) => (
                        <tr 
                           key={audio.id} 
                           onContextMenu={(e) => handleContextMenu(e, audio.id)}
                           className="group hover:bg-brand-50 transition-colors border-b border-brand-50 last:border-0 cursor-default"
                        >
                           <td className="p-4 text-brand-300 w-12 text-center hidden md:table-cell group-hover:text-brand-500 font-bold">
                              <span className="group-hover:hidden">{idx + 1}</span>
                              <button onClick={() => onPlay(audio)} className="hidden group-hover:inline-block text-brand-500">
                                 <Play size={14} fill="currentColor" />
                              </button>
                           </td>
                           <td className="p-4">
                              <div className="flex items-center gap-3">
                                 <div onClick={() => onPlay(audio)} className="md:hidden w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-500 cursor-pointer">
                                     <Play size={16} fill="currentColor" />
                                 </div>
                                 <div>
                                    <div className="text-brand-900 font-bold cursor-pointer hover:text-brand-600" onClick={() => onPlay(audio)}>{audio.title}</div>
                                    <div className="text-xs text-brand-400 font-medium md:hidden">{(audio.duration / 60).toFixed(0)}:{(audio.duration % 60).toString().padStart(2, '0')}</div>
                                 </div>
                              </div>
                           </td>
                           <td className="p-4 hidden md:table-cell">
                              <span className={`text-[10px] px-2 py-1 rounded-full font-bold ${audio.status === 'NEW' ? 'bg-brand-500/20 text-brand-600' : 'bg-brand-100 text-brand-400'}`}>
                                 {audio.status}
                              </span>
                           </td>
                           <td className="p-4 text-brand-400 text-sm font-medium text-right hidden md:table-cell">
                              {Math.floor(audio.duration / 60)}:{(audio.duration % 60).toString().padStart(2, '0')}
                           </td>
                           <td className="p-4 text-right relative">
                              <button 
                                onClick={(e) => handleMenuButtonClick(e, audio.id)}
                                className={`p-2 rounded-full transition-colors ${menuState?.id === audio.id ? 'bg-brand-100 text-brand-600' : 'text-brand-300 hover:text-brand-600 hover:bg-brand-100'}`}
                              >
                                 <MoreVertical size={16} />
                              </button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            )}
         </div>
      </div>
    </div>
  );
};

// --- Share Modal Component ---
const ShareModal: React.FC<{ folder: Folder; onClose: () => void; onUpdate: (updates: Partial<Folder>) => void }> = ({ folder, onClose, onUpdate }) => {
  const [isPublic, setIsPublic] = useState(folder.isPublic);
  const [copied, setCopied] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const shareUrl = `https://jlt.app/share/folder/${folder.id}`;

  const handleSave = () => {
    onUpdate({ isPublic });
    onClose();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-900/20 backdrop-blur-sm p-4 animate-fade-in">
       <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-brand-100 overflow-hidden flex flex-col">
          
          {/* Header */}
          <div className="p-6 border-b border-brand-100 flex justify-between items-center bg-brand-50/50">
             <h3 className="text-xl font-extrabold text-brand-900">Share Folder</h3>
             <button onClick={onClose} className="text-brand-300 hover:text-brand-600 p-1 rounded-full hover:bg-brand-100 transition-colors">
                <X size={24} />
             </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
             
             {/* Access Toggle */}
             <div>
                <label className="block text-brand-400 text-xs font-bold uppercase tracking-wider mb-3">Access Level</label>
                <div className="flex gap-3">
                   <button 
                     onClick={() => setIsPublic(false)}
                     className={`flex-1 p-3 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${!isPublic ? 'bg-brand-50 border-brand-500 text-brand-700' : 'bg-white border-brand-100 text-brand-300 hover:border-brand-200'}`}
                   >
                      <Lock size={24} className={!isPublic ? 'text-brand-500' : 'text-brand-200'} />
                      <span className="text-sm font-bold">Private</span>
                   </button>
                   <button 
                     onClick={() => setIsPublic(true)}
                     className={`flex-1 p-3 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${isPublic ? 'bg-brand-50 border-brand-500 text-brand-700' : 'bg-white border-brand-100 text-brand-300 hover:border-brand-200'}`}
                   >
                      <Globe size={24} className={isPublic ? 'text-brand-500' : 'text-brand-200'} />
                      <span className="text-sm font-bold">Public</span>
                   </button>
                </div>
             </div>

             {/* Invite (Mock) */}
             <div>
                <label className="block text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">Invite People</label>
                <div className="flex gap-2">
                   <div className="relative flex-1">
                      <UserPlus size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-300" />
                      <input 
                        type="email" 
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        placeholder="Enter email address" 
                        className="w-full bg-brand-50 border border-brand-200 rounded-xl py-2 pl-9 pr-4 text-brand-900 focus:border-brand-500 focus:outline-none focus:bg-white transition-colors"
                      />
                   </div>
                   <button className="bg-brand-200 hover:bg-brand-300 text-brand-800 px-4 rounded-xl font-bold text-sm transition-colors">Invite</button>
                </div>
             </div>

             {/* Copy Link */}
             {isPublic && (
                <div className="animate-fade-in">
                   <label className="block text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">Public Link</label>
                   <div className="flex bg-brand-50 border border-brand-200 rounded-xl p-1 pl-3 items-center">
                      <span className="flex-1 text-brand-500 text-sm truncate select-all font-medium">{shareUrl}</span>
                      <button 
                        onClick={handleCopy}
                        className={`p-2 rounded-lg transition-colors flex items-center gap-2 text-xs font-bold ${copied ? 'bg-green-500 text-white' : 'bg-white text-brand-600 hover:bg-brand-100 shadow-sm border border-brand-100'}`}
                      >
                         {copied ? <Check size={14} /> : <Copy size={14} />}
                         {copied ? 'Copied' : 'Copy'}
                      </button>
                   </div>
                </div>
             )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-brand-100 flex justify-end gap-3 bg-brand-50/50">
             <button onClick={onClose} className="px-4 py-2 text-brand-400 hover:text-brand-600 font-bold">Cancel</button>
             <button onClick={handleSave} className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-brand-500/20 transform active:scale-95 transition-all">
                Save Changes
             </button>
          </div>
       </div>
    </div>
  );
};

export default FolderDetail;
