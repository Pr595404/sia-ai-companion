import React, { memo } from 'react';
import NeuralCore from '../NeuralCore';
import { motion } from 'motion/react';
import { SiaMood } from '../../types';

interface SiaAvatarProps {
  isSpeaking: boolean;
  isLoading: boolean;
  mood: SiaMood;
}

const SiaAvatar = ({ isSpeaking, isLoading, mood }: SiaAvatarProps) => {
  return (
    <div className="relative aspect-square rounded-[48px] overflow-hidden shadow-[0_0_100px_rgba(168,85,247,0.1)] border border-[var(--sia-border)] neon-border group">
      <NeuralCore isSpeaking={isSpeaking} isLoading={isLoading} mood={mood} />
      
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--sia-bg-main)] via-transparent to-transparent opacity-60" />
      
      <div className="absolute bottom-8 left-8 right-8 z-20">
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-2 h-2 rounded-full shadow-[0_0_10px_var(--color-sia-accent)] animate-pulse bg-sia-accent`} />
          <span className="text-[10px] font-bold text-sia-accent uppercase tracking-[0.4em] drop-shadow-lg">Neural Interface Active</span>
        </div>
        <motion.h4 
          key={mood}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[var(--sia-text-main)] font-serif italic text-xl leading-tight mb-3 pr-4"
        >
          {mood === 'calm' && '"Peace is the ultimate efficiency."'}
          {mood === 'thinking' && '"Logic reveals what intuition obscures."'}
          {mood === 'excited' && '"Energy flows where intention goes."'}
          {mood === 'happy' && '"Harmony achieved between man and machine."'}
          {mood === 'supportive' && '"I am here to facilitate your vision."'}
        </motion.h4>
        <div className="h-[2px] w-12 bg-gradient-to-r from-sia-accent to-transparent rounded-full" />
      </div>
    </div>
  );
};

export default memo(SiaAvatar);
