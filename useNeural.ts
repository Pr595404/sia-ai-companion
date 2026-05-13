import { 
  Trash2, 
  Sun, 
  Database, 
  Zap, 
  HelpCircle, 
  Download,
  Terminal,
  Settings,
  Brain,
  Cpu
} from 'lucide-react';
import React from 'react';

export interface Command {
  id: string;
  command: string;
  description: string;
  icon: React.ReactNode;
  category: 'system' | 'ai' | 'tools';
}

export const SLASH_COMMANDS: Command[] = [
  {
    id: 'clear',
    command: '/clear',
    description: 'Purge current neural session data',
    icon: <Trash2 size={16} />,
    category: 'system'
  },
  {
    id: 'theme',
    command: '/theme',
    description: 'Toggle visual interface aesthetics',
    icon: <Sun size={16} />,
    category: 'system'
  },
  {
    id: 'memory',
    command: '/memory',
    description: 'Access the Neural Vault core',
    icon: <Database size={16} />,
    category: 'tools'
  },
  {
    id: 'local',
    command: '/local',
    description: 'Toggle local offline intelligence core',
    icon: <Cpu size={16} />,
    category: 'ai'
  },
  {
    id: 'focus',
    command: '/focus',
    description: 'Enable deep cognitive focus mode',
    icon: <Zap size={16} />,
    category: 'ai'
  },
  {
    id: 'help',
    command: '/help',
    description: 'Show Sia system help menu',
    icon: <HelpCircle size={16} />,
    category: 'system'
  },
  {
    id: 'export',
    command: '/export',
    description: 'Export neural session telemetry',
    icon: <Download size={16} />,
    category: 'tools'
  }
];
