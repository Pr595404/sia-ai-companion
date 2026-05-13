import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SLASH_COMMANDS, Command } from '../constants/commands';
import { Terminal, ChevronRight } from 'lucide-react';

interface CommandMenuProps {
  isOpen: boolean;
  input: string;
  onSelect: (command: Command) => void;
  onClose: () => void;
}

export default function CommandMenu({ isOpen, input, onSelect, onClose }: CommandMenuProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const query = input.startsWith('/') ? input.slice(1).toLowerCase() : '';
  const filteredCommands = SLASH_COMMANDS.filter(cmd => 
    cmd.command.toLowerCase().includes(query) || 
    cmd.description.toLowerCase().includes(query)
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      if (filteredCommands[selectedIndex]) {
        e.preventDefault();
        onSelect(filteredCommands[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  }, [filteredCommands, selectedIndex, onSelect, onClose, isOpen]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && filteredCommands.length > 0 && (
        <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      className="absolute bottom-full left-0 right-0 mb-4 z-[90] overflow-hidden"
    >
      <div className="mx-4 md:mx-0 p-2 bg-[#0a0f1e]/80 backdrop-blur-3xl border border-white/10 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/5">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 mb-2">
          <div className="p-1.5 bg-sia-accent/20 rounded-lg text-sia-accent">
            <Terminal size={14} />
          </div>
          <span className="text-[10px] font-bold text-sia-accent uppercase tracking-[0.3em]">Neural Command Interface</span>
        </div>
        
        <div className="max-h-[300px] overflow-y-auto no-scrollbar space-y-1">
          {filteredCommands.map((cmd, idx) => (
            <button
              key={cmd.id}
              onClick={() => onSelect(cmd)}
              onMouseEnter={() => setSelectedIndex(idx)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${
                idx === selectedIndex ? 'bg-sia-accent text-white shadow-lg shadow-sia-accent/20' : 'text-[var(--sia-text-muted)] hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-xl transition-colors ${idx === selectedIndex ? 'bg-white/20' : 'bg-white/5 group-hover:bg-white/10'}`}>
                  {cmd.icon}
                </div>
                <div className="text-left">
                  <p className={`text-sm font-bold tracking-wide ${idx === selectedIndex ? 'text-white' : 'text-[var(--sia-text-main)]'}`}>
                    {cmd.command}
                  </p>
                  <p className={`text-[10px] tracking-wider opacity-60 ${idx === selectedIndex ? 'text-white' : 'text-[var(--sia-text-muted)]'}`}>
                    {cmd.description}
                  </p>
                </div>
              </div>
              
              {idx === selectedIndex && (
                <motion.div layoutId="arrow" className="mr-2">
                  <ChevronRight size={16} className="animate-pulse" />
                </motion.div>
              )}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
