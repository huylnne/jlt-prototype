import React, { useState } from 'react';
import { User, Mail, Lock, Bell, Plus, Trash2, Save, ArrowLeft, Clock, Shield } from 'lucide-react';

interface UserProfileProps {
  user: { name: string; email: string };
  onBack: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user: initialUser, onBack }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'settings'>('info');
  
  // Info State
  const [name, setName] = useState(initialUser.name);
  const [email, setEmail] = useState(initialUser.email);
  const [password, setPassword] = useState('');
  
  // Settings State
  const [reminders, setReminders] = useState<string[]>(['09:00', '20:00']);
  const [newTime, setNewTime] = useState('');
  const [emailNotifications, setEmailNotifications] = useState(true);

  const handleSaveInfo = () => {
    // Mock save
    alert("Profile updated successfully!");
  };

  const addReminder = () => {
    if (newTime && !reminders.includes(newTime)) {
      setReminders([...reminders, newTime].sort());
      setNewTime('');
    }
  };

  const removeReminder = (time: string) => {
    setReminders(reminders.filter(t => t !== time));
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto pb-24 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
         <div className="flex items-center gap-4">
            <button onClick={onBack} className="flex items-center gap-2 text-brand-600 hover:text-brand-900 font-bold transition-colors">
              <ArrowLeft size={20} strokeWidth={2.5} /> Back
            </button>
         </div>
         <h1 className="text-2xl font-extrabold text-brand-900">My Profile</h1>
         <div className="w-20"></div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar / Tabs */}
        <div className="w-full md:w-64 flex flex-col gap-2">
           <div className="bg-white p-6 rounded-3xl border border-brand-200 shadow-sm text-center mb-4">
              <div className="w-24 h-24 bg-brand-100 rounded-full mx-auto mb-4 flex items-center justify-center text-brand-500">
                 <User size={48} />
              </div>
              <h2 className="font-bold text-brand-900 text-lg">{name}</h2>
              <p className="text-brand-400 text-xs">{email}</p>
           </div>

           <div className="bg-white rounded-2xl border border-brand-200 overflow-hidden shadow-sm">
              <button 
                onClick={() => setActiveTab('info')}
                className={`w-full text-left px-6 py-4 font-bold flex items-center gap-3 transition-colors ${activeTab === 'info' ? 'bg-brand-50 text-brand-700 border-l-4 border-brand-500' : 'text-brand-400 hover:bg-brand-50 hover:text-brand-600'}`}
              >
                 <User size={18} /> Personal Info
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`w-full text-left px-6 py-4 font-bold flex items-center gap-3 transition-colors ${activeTab === 'settings' ? 'bg-brand-50 text-brand-700 border-l-4 border-brand-500' : 'text-brand-400 hover:bg-brand-50 hover:text-brand-600'}`}
              >
                 <Bell size={18} /> Reminder Settings
              </button>
           </div>
        </div>

        {/* Content */}
        <div className="flex-1">
           {activeTab === 'info' && (
             <div className="bg-white p-8 rounded-3xl border border-brand-200 shadow-sm animate-fade-in space-y-6">
                <h3 className="text-xl font-bold text-brand-900 mb-4">Personal Information</h3>
                
                <div className="space-y-4">
                   <div>
                      <label className="block text-brand-700 text-sm font-bold mb-2">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-300" size={18} />
                        <input 
                          type="text" 
                          value={name} 
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-brand-50 border border-brand-200 rounded-xl py-3 pl-10 pr-4 text-brand-900 focus:border-brand-500 focus:bg-white focus:outline-none transition-colors font-medium"
                        />
                      </div>
                   </div>

                   <div>
                      <label className="block text-brand-700 text-sm font-bold mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-300" size={18} />
                        <input 
                          type="email" 
                          value={email} 
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-brand-50 border border-brand-200 rounded-xl py-3 pl-10 pr-4 text-brand-900 focus:border-brand-500 focus:bg-white focus:outline-none transition-colors font-medium"
                        />
                      </div>
                   </div>

                   <div>
                      <label className="block text-brand-700 text-sm font-bold mb-2">Change Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-300" size={18} />
                        <input 
                          type="password" 
                          placeholder="Enter new password to change"
                          value={password} 
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full bg-brand-50 border border-brand-200 rounded-xl py-3 pl-10 pr-4 text-brand-900 focus:border-brand-500 focus:bg-white focus:outline-none transition-colors font-medium"
                        />
                      </div>
                   </div>
                </div>

                <div className="pt-4 border-t border-brand-100 flex justify-end">
                   <button 
                     onClick={handleSaveInfo}
                     className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-brand-500/20 flex items-center gap-2 transition-transform active:scale-95"
                   >
                      <Save size={18} /> Save Changes
                   </button>
                </div>
             </div>
           )}

           {activeTab === 'settings' && (
             <div className="bg-white p-8 rounded-3xl border border-brand-200 shadow-sm animate-fade-in space-y-6">
                <h3 className="text-xl font-bold text-brand-900 mb-4">Notification Settings</h3>
                
                {/* Email Toggle */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-brand-50 border border-brand-100">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-500 shadow-sm">
                         <Bell size={20} />
                      </div>
                      <div>
                         <h4 className="font-bold text-brand-900">Email Reminders</h4>
                         <p className="text-xs text-brand-500">Receive daily streak reminders</p>
                      </div>
                   </div>
                   <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" checked={emailNotifications} onChange={(e) => setEmailNotifications(e.target.checked)} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                   </label>
                </div>

                {/* Time List */}
                <div className={`space-y-4 transition-opacity ${!emailNotifications ? 'opacity-50 pointer-events-none' : ''}`}>
                   <h4 className="font-bold text-brand-700 text-sm uppercase tracking-wider flex items-center gap-2">
                      <Clock size={16} /> Reminder Times
                   </h4>
                   
                   <div className="space-y-2">
                      {reminders.map((time, index) => (
                         <div key={index} className="flex items-center justify-between p-3 bg-white border border-brand-200 rounded-xl">
                            <span className="font-bold text-brand-800 text-lg font-mono">{time}</span>
                            <button onClick={() => removeReminder(time)} className="text-brand-300 hover:text-rose-500 p-2 transition-colors">
                               <Trash2 size={18} />
                            </button>
                         </div>
                      ))}
                   </div>

                   {/* Add Time */}
                   <div className="flex gap-2 pt-2">
                      <input 
                        type="time" 
                        value={newTime}
                        onChange={(e) => setNewTime(e.target.value)}
                        className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2 text-brand-900 focus:border-brand-500 outline-none font-bold flex-1"
                      />
                      <button 
                        onClick={addReminder}
                        className="bg-brand-100 hover:bg-brand-200 text-brand-700 px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors"
                      >
                         <Plus size={18} /> Add
                      </button>
                   </div>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;