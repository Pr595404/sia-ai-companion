import { motion } from 'motion/react';
import { Cpu, Activity, Zap } from 'lucide-react';
import { SiaMood } from '../types';

export default function NeuralCore({ 
  isSpeaking, 
  isLoading, 
  mood = 'calm' 
}: { 
  isSpeaking: boolean, 
  isLoading: boolean,
  mood?: SiaMood
}) {
  const moodColors = {
    calm: { primary: 'rgba(168,85,247,1)', accent: 'rgba(168,85,247,0.3)', secondary: 'rgba(37,99,235,1)' },
    thinking: { primary: 'rgba(59,130,246,1)', accent: 'rgba(59,130,246,0.3)', secondary: 'rgba(96,165,250,1)' },
    excited: { primary: 'rgba(236,72,153,1)', accent: 'rgba(236,72,153,0.3)', secondary: 'rgba(244,114,182,1)' },
    happy: { primary: 'rgba(34,197,94,1)', accent: 'rgba(34,197,94,0.3)', secondary: 'rgba(74,222,128,1)' },
    supportive: { primary: 'rgba(249,115,22,1)', accent: 'rgba(249,115,22,0.3)', secondary: 'rgba(251,146,60,1)' }
  };

  const currentColors = moodColors[mood] || moodColors.calm;

  return (
    <div className="relative w-full h-full bg-[var(--sia-bg-main)] flex items-center justify-center overflow-hidden transition-colors duration-1000">
      {/* Background Grid/Matrix effect */}
      <div className="absolute inset-0 opacity-10" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, ${currentColors.accent} 1px, transparent 0)`,
          backgroundSize: '24px 24px' 
        }} 
      />

      {/* Cinematic Light Leaks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ x: [-100, 100], y: [-50, 50], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{ background: `radial-gradient(circle, ${currentColors.primary} 0%, transparent 70%)`, left: '-10%', top: '-10%' }}
        />
        <motion.div 
          animate={{ x: [100, -100], y: [50, -50], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ background: `radial-gradient(circle, ${currentColors.secondary} 0%, transparent 70%)`, right: '-5%', bottom: '-10%' }}
        />
      </div>

      {/* Scanning Beam */}
      {isLoading && (
        <motion.div 
          initial={{ top: "-100%" }}
          animate={{ top: "200%" }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[2px] z-50 pointer-events-none"
          style={{ background: `linear-gradient(90deg, transparent, ${currentColors.primary}, transparent)`, boxShadow: `0 0 20px ${currentColors.primary}` }}
        />
      )}
      
      {/* Outer Rotating Rings */}
      <motion.div 
        animate={{ rotate: 360, borderColor: currentColors.accent }}
        transition={{ 
          rotate: { duration: mood === 'excited' ? 10 : 20, repeat: Infinity, ease: "linear" },
          borderColor: { duration: 1 }
        }}
        className="absolute w-64 h-64 border rounded-full"
      />
      
      <motion.div 
        animate={{ rotate: -360, borderColor: `${currentColors.secondary}20` }}
        transition={{ 
          rotate: { duration: mood === 'thinking' ? 30 : 15, repeat: Infinity, ease: "linear" },
          borderColor: { duration: 1 }
        }}
        className="absolute w-48 h-48 border rounded-full border-dashed"
      />

      {/* Central Core */}
      <div className="relative z-10 flex items-center justify-center">
        <motion.div
          animate={{ 
            scale: isSpeaking || isLoading || mood === 'excited' ? [1, 1.15, 1] : [1, 1.05, 1],
            boxShadow: isSpeaking || isLoading 
              ? [`0 0 20px ${currentColors.accent}`, `0 0 60px ${currentColors.primary}`, `0 0 20px ${currentColors.accent}`]
              : [`0 0 10px ${currentColors.accent}`, `0 0 30px ${currentColors.primary}`, `0 0 10px ${currentColors.accent}`]
          }}
          transition={{ duration: mood === 'excited' ? 1 : 2, repeat: Infinity }}
          className="w-32 h-32 bg-[var(--sia-bg-glass)] rounded-full flex items-center justify-center border-4 backdrop-blur-xl relative overflow-hidden transition-all duration-1000"
          style={{ borderColor: `${currentColors.primary}40` }}
        >
          {/* Pulse Effect */}
          <motion.div 
            animate={{ opacity: [0.1, 0.3, 0.1], backgroundColor: currentColors.accent }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0"
          />
          
          <div className="flex flex-col items-center gap-1" style={{ color: currentColors.primary }}>
            <Cpu size={40} className={isLoading || mood === 'thinking' ? "animate-spin" : ""} />
            <div className="flex gap-1">
              {[1, 2, 3].map(i => (
                <motion.div 
                  key={i}
                  animate={{ height: isSpeaking ? [4, 12, 4] : (mood === 'excited' ? [4, 10, 4] : [4, 6, 4]) }}
                  transition={{ repeat: Infinity, duration: mood === 'excited' ? 0.3 : 0.5, delay: i * 0.1 }}
                  className="w-1 rounded-full"
                  style={{ backgroundColor: currentColors.primary }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Orbiting Elements */}
        {['AI', 'SIA', 'MANAGER'].map((text, i) => (
          <motion.div
            key={text}
            animate={{ 
              rotate: 360,
              translateY: isSpeaking || mood === 'excited' ? -100 : -80
            }}
            transition={{ 
              rotate: { duration: 10 + i * 2, repeat: Infinity, ease: "linear" },
              translateY: { duration: 1, repeat: Infinity, repeatType: "reverse" }
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            <span 
              className="text-[8px] font-mono font-bold bg-[var(--sia-bg-glass)] px-2 py-0.5 rounded-full border whitespace-nowrap shadow-lg transition-all duration-1000"
              style={{ color: `${currentColors.primary}90`, borderColor: `${currentColors.primary}40` }}
            >
              {text}
            </span>
          </motion.div>
        ))}
      </div>


      {/* HUD Info */}
      <div className="absolute top-8 left-8 right-8 flex justify-between">
        <div className="flex items-center gap-2">
          <Activity size={12} className="text-sia-accent" />
          <span className="text-[8px] font-bold text-sia-accent/60 uppercase tracking-widest">Neural Link 0.99</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap size={12} className="text-yellow-400" />
          <span className="text-[8px] font-bold text-yellow-400/60 uppercase tracking-widest">Core Power 100%</span>
        </div>
      </div>
    </div>
  );
}
