import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Activity, 
  MessageSquare, 
  Database, 
  BrainCircuit, 
  TrendingUp, 
  Clock, 
  Zap,
  Target,
  ArrowRight,
  ChevronLeft
} from 'lucide-react';
import { Message, UserMemory, UserProfile, SiaMood } from '../types';

interface DashboardProps {
  isOpen: boolean;
  messages: Message[];
  memories: UserMemory[];
  userProfile: UserProfile;
  siaMood: SiaMood;
  onClose: () => void;
}

const DASH_COLORS = ['#a855f7', '#2563eb', '#00f2ff', '#3b82f6'];

export default function Dashboard({ isOpen, messages, memories, userProfile, siaMood, onClose }: DashboardProps) {
  // Compute Analytics
  const analytics = useMemo(() => {
    if (!messages) return { totalMessages: 0, userMessages: 0, assistantMessages: 0, activityData: [], moodData: [] };
    const userMessages = messages.filter(m => m.role === 'user').length;
    const assistantMessages = messages.filter(m => m.role === 'assistant').length;
    
    // Activity by last 7 days (mocking dates for visualization)
    const activityData = [
      { day: 'Mon', messages: 12 },
      { day: 'Tue', messages: 18 },
      { day: 'Wed', messages: 15 },
      { day: 'Thu', messages: 24 },
      { day: 'Fri', messages: 32 },
      { day: 'Sat', messages: 10 },
      { day: 'Sun', messages: assistantMessages },
    ];

    // Mood distribution (mocking for example)
    const moodData = [
      { name: 'Calm', value: 45 },
      { name: 'Thinking', value: 25 },
      { name: 'Excited', value: 15 },
      { name: 'Supportive', value: 15 },
    ];

    return {
      totalMessages: messages.length,
      userMessages,
      assistantMessages,
      activityData,
      moodData
    };
  }, [messages]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          className="fixed inset-0 z-[100] bg-[#020617] overflow-y-auto atmosphere-bg"
        >
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '48px 48px' }} 
      />

      <div className="max-w-7xl mx-auto p-6 md:p-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6 relative z-10">
          <div className="flex items-center gap-6">
            <button 
              onClick={onClose}
              className="p-4 rounded-3xl bg-white/5 border border-white/10 text-sia-accent hover:bg-sia-accent/10 transition-all group"
            >
              <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <h1 className="text-4xl font-serif text-white tracking-tight">Sia <span className="text-sia-accent">Intelligence Dashboard</span></h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-1.5 h-1.5 rounded-full bg-sia-neon animate-pulse" />
                <p className="text-[10px] font-bold text-sia-accent uppercase tracking-[0.4em]">Real-time Cognitive Diagnostics</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/[0.03] border border-white/5 p-2 rounded-[24px] backdrop-blur-xl">
             <div className="px-6 py-3 border-r border-white/5">
                <p className="text-[9px] font-bold text-[var(--sia-text-muted)] uppercase tracking-widest mb-1">System Entropy</p>
                <div className="flex items-center gap-2">
                   <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "34%" }}
                        className="h-full bg-sia-neon"
                      />
                   </div>
                   <span className="text-[10px] font-mono text-sia-neon">34.2%</span>
                </div>
             </div>
             <div className="px-6 py-3">
                <p className="text-[9px] font-bold text-[var(--sia-text-muted)] uppercase tracking-widest mb-1">Latency</p>
                <p className="text-xl font-mono text-white tracking-tighter">0.024<span className="text-xs text-sia-accent ml-1">ms</span></p>
             </div>
          </div>
        </header>

        {/* Main Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {/* Quick Stats */}
          <motion.div variants={itemVariants} className="sia-glass p-8 rounded-[40px] border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <MessageSquare size={80} />
            </div>
            <p className="text-[10px] font-bold text-[var(--sia-text-muted)] uppercase tracking-[0.3em] mb-4">Total Interactions</p>
            <h3 className="text-5xl font-serif text-white mb-2">{analytics.totalMessages}</h3>
            <div className="flex items-center gap-2 text-sia-neon text-[10px] font-bold tracking-widest">
              <TrendingUp size={12} /> 12% FROM LAST CYCLE
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="sia-glass p-8 rounded-[40px] border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <Database size={80} />
            </div>
            <p className="text-[10px] font-bold text-[var(--sia-text-muted)] uppercase tracking-[0.3em] mb-4">Neural Fragments</p>
            <h3 className="text-5xl font-serif text-white mb-2">{memories.length}</h3>
            <div className="flex items-center gap-2 text-sia-accent text-[10px] font-bold tracking-widest">
              <Zap size={12} /> SYNCED TO CORE
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="sia-glass p-8 rounded-[40px] border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <BrainCircuit size={80} />
            </div>
            <p className="text-[10px] font-bold text-[var(--sia-text-muted)] uppercase tracking-[0.3em] mb-4">Evolution Lvl</p>
            <h3 className="text-5xl font-serif text-white mb-2">{userProfile.evolutionLevel || 1}.0</h3>
            <div className="flex items-center gap-2 text-sia-neon text-[10px] font-bold tracking-widest uppercase">
              <Target size={12} /> Adaptive Mesh Active
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="sia-glass p-8 rounded-[40px] border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <Activity size={80} />
            </div>
            <p className="text-[10px] font-bold text-[var(--sia-text-muted)] uppercase tracking-[0.3em] mb-4">Current Mood</p>
            <h3 className="text-4xl font-serif text-white mb-3 capitalize">{siaMood}</h3>
            <div className="px-3 py-1 rounded-full bg-sia-accent/10 border border-sia-accent/20 text-[8px] font-bold text-sia-accent uppercase tracking-widest w-fit">
              Resonance Stable
            </div>
          </motion.div>
        </motion.div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Activity Graph */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2 sia-glass p-10 rounded-[48px] border border-white/5 overflow-hidden relative"
          >
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-xl font-serif text-white">Neural Activity Graph</h3>
                <p className="text-[9px] font-bold text-sia-accent uppercase tracking-[0.3em] mt-1">Chat volume over time</p>
              </div>
              <div className="flex gap-2">
                {['1H', '24H', '7D', 'ALL'].map(t => (
                  <button key={t} className={`px-4 py-1.5 rounded-xl text-[9px] font-bold transition-all ${t === '7D' ? 'bg-sia-accent text-white' : 'bg-white/5 text-[var(--sia-text-muted)] hover:bg-white/10'}`}>{t}</button>
                ))}
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.activityData}>
                  <defs>
                    <linearGradient id="colorMsg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '10px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="messages" 
                    stroke="#a855f7" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorMsg)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Mood Pie Chart */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="sia-glass p-10 rounded-[48px] border border-white/5 flex flex-col items-center"
          >
            <div className="w-full mb-8">
              <h3 className="text-xl font-serif text-white">Sentiment Profile</h3>
              <p className="text-[9px] font-bold text-sia-neon uppercase tracking-[0.3em] mt-1">Emotional Distribution</p>
            </div>

            <div className="h-[250px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.moodData}
                    innerRadius={80}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {analytics.moodData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={DASH_COLORS[index % DASH_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', fontSize: '10px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                 <p className="text-[9px] font-bold text-[var(--sia-text-muted)] uppercase tracking-widest">Stability</p>
                 <p className="text-3xl font-serif text-white">96%</p>
              </div>
            </div>

            <div className="mt-8 space-y-3 w-full">
              {analytics.moodData.map((mood, i) => (
                <div key={mood.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: DASH_COLORS[i] }} />
                    <span className="text-[10px] font-bold text-[var(--sia-text-muted)] uppercase tracking-widest">{mood.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-white">{mood.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* User Profile & Footer Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
           <motion.div variants={itemVariants} className="sia-glass p-10 rounded-[48px] border border-white/5 flex items-center gap-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Zap size={120} />
              </div>
              <div className="w-24 h-24 rounded-full bg-sia-accent/10 border-2 border-sia-accent/30 flex items-center justify-center text-sia-accent shadow-[0_0_40px_rgba(168,85,247,0.2)]">
                <Target size={40} />
              </div>
              <div>
                <h3 className="text-2xl font-serif text-white mb-2">{userProfile.name} <span className="text-sia-accent text-sm ml-2 opacity-60">Verified Admin</span></h3>
                <p className="text-xs text-[var(--sia-text-muted)] mb-6 max-w-sm">Neural link established since {new Date().toLocaleDateString()}. Optimization protocols currently in phase 4.2.</p>
                <div className="flex gap-4">
                  <button className="px-6 py-2 bg-sia-accent text-white text-[10px] font-bold rounded-full uppercase tracking-widest hover:scale-105 transition-transform">Edit Identity</button>
                  <button className="px-6 py-2 bg-white/5 text-white text-[10px] font-bold rounded-full uppercase tracking-widest hover:bg-white/10 transition-colors">Neural Reset</button>
                </div>
              </div>
           </motion.div>

           <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6">
              <button className="sia-glass p-8 rounded-[40px] border border-white/5 flex flex-col items-center justify-center text-center group hover:bg-sia-accent/5 transition-colors">
                <div className="p-4 bg-sia-accent/10 rounded-3xl text-sia-accent mb-4 group-hover:scale-110 transition-transform">
                   <Clock size={24} />
                </div>
                <p className="text-[10px] font-bold text-white uppercase tracking-widest">Interface Logs</p>
                <ArrowRight size={16} className="mt-4 text-sia-accent opacity-40" />
              </button>
              <button 
                onClick={onClose}
                className="sia-glass p-8 rounded-[40px] border border-white/5 flex flex-col items-center justify-center text-center group bg-sia-accent relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="p-4 bg-white/20 rounded-3xl text-white mb-4 group-hover:scale-110 transition-transform relative z-10">
                   <Zap size={24} />
                </div>
                <p className="text-[10px] font-bold text-white uppercase tracking-widest relative z-10">Return to Core</p>
                <ArrowRight size={16} className="mt-4 text-white opacity-40 relative z-10" />
              </button>
           </motion.div>
        </div>
      </div>

      {/* Futuristic Floating Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 pointer-events-none z-50">
         <div className="max-w-7xl mx-auto flex items-center justify-between px-10 py-4 bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-full">
            <div className="flex gap-10">
               <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-sia-neon" />
                  <span className="text-[9px] font-mono text-[var(--sia-text-muted)] uppercase tracking-widest">Sia Core // Live</span>
               </div>
               <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-sia-accent" />
                  <span className="text-[9px] font-mono text-[var(--sia-text-muted)] uppercase tracking-widest">Diagnostic Level 3</span>
               </div>
            </div>
            <div className="text-[9px] font-mono text-white/20 tracking-tighter uppercase">
               SYSTEM TIME: {new Date().toLocaleTimeString()} // ID: SIA-DASH-X9
            </div>
         </div>
      </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
