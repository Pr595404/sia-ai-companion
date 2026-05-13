import { useState, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Send, Mic, BrainCircuit } from 'lucide-react';

// Hooks
import { useAuth } from './hooks/useAuth';
import { useNeural } from './hooks/useNeural';
import { useVoice } from './hooks/useVoice';
import { useChat } from './hooks/useChat';

// Types
import { WorkMode } from './types';

// Components
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import MessageList from './components/chat/MessageList';
import BiometricAuth from './components/BiometricAuth';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy Loaded Components
const Dashboard = lazy(() => import('./components/Dashboard'));
const MemorySidebar = lazy(() => import('./components/MemorySidebar'));
const CommandMenu = lazy(() => import('./components/CommandMenu'));

export default function App() {
  const [mode, setMode] = useState<WorkMode>('assistant');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showDashboard, setShowDashboard] = useState(false);
  const [isMemoryOpen, setIsMemoryOpen] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isLocalMode, setIsLocalMode] = useState(false);

  // Core Hooks
  const { 
    isLocked, 
    isEnrolled, 
    lock, 
    unlock, 
    enroll, 
    getStoredDescriptor, 
    updateInteraction 
  } = useAuth();
  const { 
    memories, 
    setMemories, 
    userProfile, 
    setUserProfile, 
    evolutionLevel, 
    isEvolving, 
    evolveSystem,
    showMemoryNotice
  } = useNeural();

  const handleVoiceInput = (text: string) => {
    sendMessage(text);
  };

  const { isVoiceEnabled, setIsVoiceEnabled, isSpeaking, isListening, speak, stopSpeaking, toggleListening } = useVoice(handleVoiceInput);

  const { 
    messages, 
    setMessages, 
    input, 
    setInput, 
    isLoading, 
    siaMood, 
    setSiaMood, 
    sendMessage 
  } = useChat(mode, userProfile, memories, isVoiceEnabled, speak, updateInteraction, isLocalMode);

  const onEvolve = async () => {
    const sysMsg = await evolveSystem();
    setMessages(prev => [...prev, sysMsg]);
  };

  if (isLocked) {
    return (
      <ErrorBoundary>
        <BiometricAuth 
          isEnrolled={isEnrolled}
          onVerified={unlock}
          onEnroll={enroll}
          storedDescriptor={getStoredDescriptor()}
        />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className={`min-h-screen h-screen flex border-sia-ink/5 overflow-hidden atmosphere-bg transition-colors duration-1000 ${theme === 'light' ? 'light-theme' : 'bg-[#020617]'}`}>
        
        {/* Optimized Sidebar */}
        {!isFocusMode && (
          <Sidebar 
            siaMood={siaMood}
            isSpeaking={isSpeaking}
            isLoading={isLoading}
            evolutionLevel={evolutionLevel}
            isEvolving={isEvolving}
            onEvolve={onEvolve}
            onLock={lock}
          />
        )}

        <main className={`flex-1 flex flex-col max-w-6xl mx-auto p-4 md:p-10 relative transition-all duration-700 ${isFocusMode ? 'scale-105' : ''}`}>
          <Header 
            mode={mode}
            setMode={setMode}
            theme={theme}
            setTheme={setTheme}
            isVoiceEnabled={isVoiceEnabled}
            toggleVoice={() => setIsVoiceEnabled(!isVoiceEnabled)}
            isFocusMode={isFocusMode}
            setIsFocusMode={setIsFocusMode}
            setShowDashboard={setShowDashboard}
            setIsMemoryOpen={setIsMemoryOpen}
            setIsLocked={lock}
            isSpeaking={isSpeaking}
            isLoading={isLoading}
            siaMood={siaMood}
            updateInteraction={updateInteraction}
            setSiaMood={setSiaMood}
          />

          <div className="flex-1 sia-glass rounded-[48px] p-8 mb-8 overflow-y-auto no-scrollbar flex flex-col relative group floating-panel">
            <div className="absolute inset-0 opacity-[0.01] pointer-events-none" 
              style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '100px 100px' }} 
            />
            
            <AnimatePresence>
              {showMemoryNotice && (
                <motion.div
                  initial={{ opacity: 0, y: -20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute top-6 left-1/2 -translate-x-1/2 z-50 px-8 py-3 bg-sia-accent/10 border border-sia-accent/30 rounded-full backdrop-blur-3xl flex items-center gap-4 shadow-2xl shadow-sia-accent/20 ring-1 ring-white/10"
                >
                  <div className="p-1.5 bg-sia-accent rounded-full shadow-[0_0_15px_var(--color-sia-accent)]">
                    <BrainCircuit size={14} className="text-white" />
                  </div>
                  <span className="text-[10px] font-bold text-sia-accent uppercase tracking-[0.3em]">Long-term memory synchronized</span>
                </motion.div>
              )}
            </AnimatePresence>
   
            <MessageList messages={messages} />
          </div>

          {/* Input Area */}
          <div className={`relative transition-all duration-500 ${isFocusMode ? 'scale-110 -translate-y-4' : ''}`}>
            <Suspense fallback={null}>
              <CommandMenu 
                isOpen={input.startsWith('/')} 
                input={input}
                onSelect={(cmd) => setInput(`${cmd.command} `)} 
                onClose={() => setInput('')}
              />
            </Suspense>
            
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-sia-accent/20 to-sia-neon/20 rounded-[36px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-[var(--sia-bg-main)]/40 backdrop-blur-3xl border border-white/5 rounded-[36px] p-3 flex items-center gap-3 shadow-2xl shadow-black/40 ring-1 ring-white/5 group-hover:border-white/10 transition-all">
                <button 
                  onClick={toggleListening}
                  className={`p-5 rounded-3xl transition-all relative overflow-hidden ${isListening ? 'bg-sia-accent text-white scale-95 shadow-[0_0_30px_rgba(168,85,247,0.5)]' : 'bg-white/5 text-[var(--sia-text-muted)] hover:text-sia-accent hover:bg-white/10'}`}
                >
                  <Mic size={24} className={isListening ? 'animate-pulse' : ''} />
                  {isListening && (
                    <motion.div 
                      layoutId="mic-active"
                      className="absolute inset-0 bg-white/20"
                      initial={{ scale: 0 }}
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    />
                  )}
                </button>
                
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    updateInteraction();
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder={isListening ? "Listening to neural input..." : "Input Neural Directive..."}
                  className="flex-1 bg-transparent border-none outline-none text-[var(--sia-text-main)] py-4 px-2 text-base md:text-lg tracking-wide placeholder:text-[var(--sia-text-muted)] placeholder:opacity-30"
                />

                <div className="flex items-center gap-2 pr-2">
                  <button 
                    onClick={() => sendMessage()}
                    disabled={!input.trim() || isLoading}
                    className={`p-5 rounded-3xl transition-all shadow-xl ${input.trim() ? 'bg-sia-accent text-white hover:scale-105 active:scale-95 shadow-sia-accent/30' : 'bg-white/5 text-white/10 cursor-not-allowed'}`}
                  >
                    <Send size={24} />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between px-8 mt-4">
              <div className="flex items-center gap-3 text-[9px] text-[var(--sia-text-muted)] uppercase tracking-[0.3em] font-bold">
                <div className="w-1.5 h-1.5 rounded-full bg-sia-neon shadow-[0_0_6px_var(--color-sia-neon)]" />
                Secure Uplink: 420.1 GB/S
              </div>
              <div className="text-[9px] text-[var(--sia-text-muted)] uppercase tracking-[0.3em] font-bold flex items-center gap-2">
                <span className="opacity-40">Local Priority:</span>
                <button 
                  onClick={() => setIsLocalMode(!isLocalMode)}
                  className={`transition-colors ${isLocalMode ? 'text-sia-neon' : 'hover:text-white'}`}
                >
                  {isLocalMode ? 'ACTIVE' : 'STANDBY'}
                </button>
              </div>
            </div>
          </div>
        </main>

        <Suspense fallback={null}>
          <MemorySidebar 
            isOpen={isMemoryOpen} 
            onClose={() => setIsMemoryOpen(false)} 
            memories={memories}
            onDeleteMemory={(id) => setMemories(prev => prev.filter(m => m.id !== id))}
            onAddMemory={(m) => setMemories(prev => [{ ...m, id: Date.now().toString(), timestamp: Date.now() } as any, ...prev])}
            onUpdateMemory={(id, updates) => setMemories(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m))}
            userProfile={userProfile}
            onUpdateProfile={(updates) => setUserProfile(prev => ({ ...prev, ...updates }))}
          />
          <Dashboard 
            isOpen={showDashboard} 
            onClose={() => setShowDashboard(false)} 
            messages={messages}
            memories={memories}
            userProfile={userProfile}
            siaMood={siaMood}
          />
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}
