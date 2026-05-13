import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Brain, 
  Trash2, 
  Plus, 
  User, 
  Sparkles,
  Search,
  Database,
  ShieldAlert
} from 'lucide-react';
import { UserMemory, UserProfile } from '../types';
import { useState } from 'react';

interface MemorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  memories: UserMemory[];
  onDeleteMemory: (id: string) => void;
  onAddMemory: (memory: Partial<UserMemory>) => void;
  onUpdateMemory: (id: string, updates: Partial<UserMemory>) => void;
  userProfile: UserProfile;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
}

export default function MemorySidebar({
  isOpen,
  onClose,
  memories,
  onDeleteMemory,
  onAddMemory,
  onUpdateMemory,
  userProfile,
  onUpdateProfile
}: MemorySidebarProps) {
  const [activeTab, setActiveTab] = useState<'memories' | 'profile'>('memories');
  const [search, setSearch] = useState('');

  const filteredMemories = memories.filter(m => 
    m.title.toLowerCase().includes(search.toLowerCase()) || 
    m.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%', opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.5 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-screen w-full sm:w-[500px] bg-[var(--sia-bg-main)]/80 backdrop-blur-3xl border-l border-white/10 z-[70] flex flex-col shadow-[-50px_0_100px_rgba(0,0,0,0.5)]"
          >
            {/* Animated Grid Background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
              style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} 
            />

            <div className="p-8 flex items-center justify-between border-b border-white/5 relative z-10">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-sia-accent/10 rounded-[20px] text-sia-accent ring-1 ring-sia-accent/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                  <Database size={24} />
                </div>
                <div>
                  <h2 className="text-xl font-serif text-[var(--sia-text-main)] tracking-tight">Neural Vault</h2>
                  <p className="text-[9px] uppercase font-bold tracking-[0.3em] text-sia-accent/60 mt-0.5">Authorized Intelligence Only</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-3 rounded-2xl bg-white/5 text-[var(--sia-text-muted)] hover:text-white hover:bg-white/10 transition-all border border-white/5"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex p-2 gap-1 mx-8 mt-6 bg-white/[0.03] rounded-2xl border border-white/5 relative z-10">
              <button
                onClick={() => setActiveTab('memories')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'memories' ? 'bg-sia-accent text-white shadow-lg shadow-sia-accent/20' : 'text-[var(--sia-text-muted)] hover:bg-white/5'
                }`}
              >
                <Brain size={16} /> Memories
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === 'profile' ? 'bg-sia-accent text-white shadow-lg shadow-sia-accent/20' : 'text-[var(--sia-text-muted)] hover:bg-white/5'
                }`}
              >
                <User size={16} /> Identity
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-8 relative z-10">
              {activeTab === 'memories' ? (
                <div className="space-y-8">
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-sia-accent transition-colors" size={18} />
                    <input 
                      type="text"
                      placeholder="SCAN NEURAL PATHS..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full bg-white/[0.03] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-xs font-mono tracking-widest text-[var(--sia-text-main)] outline-none focus:border-sia-accent/50 focus:ring-1 focus:ring-sia-accent/20 transition-all"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold text-[var(--sia-text-muted)] uppercase tracking-[0.2em]">Stored Data Vectors ({filteredMemories.length})</p>
                    <button 
                      onClick={() => onAddMemory({ title: 'Neural Fragment', content: '', type: 'general' })}
                      className="flex items-center gap-2 text-[10px] font-bold text-sia-accent hover:text-white transition-colors"
                    >
                      <Plus size={14} /> NEW ENTRY
                    </button>
                  </div>

                  <div className="space-y-4">
                    {filteredMemories.map((m) => (
                      <motion.div
                        layout
                        key={m.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-5 bg-white/[0.02] border border-white/5 rounded-[24px] group hover:border-sia-accent/30 transition-all hover:bg-white/[0.04]"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <input 
                            value={m.title}
                            onChange={(e) => onUpdateMemory(m.id, { title: e.target.value })}
                            className="bg-transparent border-none outline-none font-serif text-[var(--sia-text-main)] text-lg w-full"
                          />
                          <button 
                            onClick={() => onDeleteMemory(m.id)}
                            className="p-2 opacity-0 group-hover:opacity-100 text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <textarea 
                          value={m.content}
                          onChange={(e) => onUpdateMemory(m.id, { content: e.target.value })}
                          className="w-full bg-transparent border-none outline-none text-xs text-[var(--sia-text-muted)] resize-none h-20 custom-scrollbar leading-relaxed"
                          placeholder="Fragment content..."
                        />
                        <div className="mt-2 text-[8px] font-mono text-sia-accent/40 uppercase tracking-widest">
                          {new Date(m.timestamp).toLocaleDateString()} // VECTOR_{m.id.substring(0, 4)}
                        </div>
                      </motion.div>
                    ))}
                    {filteredMemories.length === 0 && (
                      <div className="py-20 text-center">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/5 text-[var(--sia-text-muted)]">
                          <Brain size={32} className="opacity-20" />
                        </div>
                        <p className="text-xs text-[var(--sia-text-muted)] uppercase tracking-widest">No neural resonance detected</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-10">
                   <div className="relative rounded-[40px] overflow-hidden p-8 border border-white/5 bg-gradient-to-br from-sia-accent/10 to-transparent">
                     <div className="absolute top-0 right-0 p-6 opacity-10">
                       <ShieldAlert size={80} />
                     </div>
                     <div className="flex flex-col items-center gap-4 relative z-10">
                        <div className="w-24 h-24 rounded-full bg-sia-accent/20 border-2 border-sia-accent/40 flex items-center justify-center text-sia-accent shadow-[0_0_40px_rgba(168,85,247,0.3)]">
                          <User size={40} />
                        </div>
                        <h4 className="text-xl font-serif text-white">Identity Matrix</h4>
                        <div className="px-4 py-1 bg-sia-accent text-[10px] font-bold rounded-full uppercase tracking-widest">Verified User</div>
                     </div>
                   </div>

                   <div className="space-y-6">
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold text-[var(--sia-text-muted)] uppercase tracking-[0.3em] ml-2">Display Name</label>
                        <input 
                          value={userProfile.name}
                          onChange={(e) => onUpdateProfile({ name: e.target.value })}
                          className="w-full bg-white/[0.03] border border-white/5 rounded-2xl py-4 px-5 text-sm text-[var(--sia-text-main)] outline-none focus:border-sia-accent/40"
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] font-bold text-[var(--sia-text-muted)] uppercase tracking-[0.3em] ml-2">Neural Synchronization</label>
                        <div className="p-5 bg-white/[0.03] border border-white/5 rounded-2xl">
                          <div className="flex items-center justify-between mb-3 text-[10px] font-mono text-sia-accent">
                            <span>LEVEL {userProfile.evolutionLevel || 1}</span>
                            <span>{Math.floor(((userProfile.evolutionLevel || 1) / 10) * 100)}% SYNC</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-sia-accent rounded-full shadow-[0_0_10px_var(--color-sia-accent)]" style={{ width: `${((userProfile.evolutionLevel || 1) / 10) * 100}%` }} />
                          </div>
                        </div>
                      </div>

                      <div className="sia-glass p-6 rounded-[32px] border border-white/5 flex items-center gap-4">
                        <div className="p-3 bg-sia-neon/20 rounded-2xl text-sia-neon">
                          <Sparkles size={24} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-white uppercase tracking-widest">Evolutionary AI</p>
                          <p className="text-[9px] text-[var(--sia-text-muted)] mt-1">Sia adapts to your workflow in real-time, optimizing cognitive load.</p>
                        </div>
                      </div>
                   </div>
                </div>
              )}
            </div>

            <div className="p-8 border-t border-white/5 bg-white/[0.01] relative z-10">
              <button 
                onClick={onClose}
                className="w-full py-5 rounded-[24px] bg-gradient-to-r from-sia-accent to-sia-secondary text-white font-bold text-xs uppercase tracking-[0.3em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-sia-accent/20"
              >
                CLOSE ACCESS
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
