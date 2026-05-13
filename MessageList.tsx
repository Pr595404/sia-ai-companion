import { useState, useEffect, useCallback } from 'react';
import { UserMemory, UserProfile, Message } from '../types';

const STORAGE_KEY_MEMORIES = 'sia_memories';
const STORAGE_KEY_PROFILE = 'sia_profile';

export const useNeural = () => {
  const [memories, setMemories] = useState<UserMemory[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Authorized User',
    preferences: [],
    evolutionLevel: 1
  });
  const [evolutionLevel, setEvolutionLevel] = useState(1);
  const [isEvolving, setIsEvolving] = useState(false);
  const [showMemoryNotice, setShowMemoryNotice] = useState(false);

  useEffect(() => {
    const savedMemories = localStorage.getItem(STORAGE_KEY_MEMORIES);
    const savedProfile = localStorage.getItem(STORAGE_KEY_PROFILE);

    if (savedMemories) {
      setMemories(JSON.parse(savedMemories));
      setShowMemoryNotice(true);
      setTimeout(() => setShowMemoryNotice(false), 5000);
    }

    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setUserProfile(profile);
      setEvolutionLevel(profile.evolutionLevel || 1);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_MEMORIES, JSON.stringify(memories));
  }, [memories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify({ ...userProfile, evolutionLevel }));
  }, [userProfile, evolutionLevel]);

  const evolveSystem = useCallback(() => {
    setIsEvolving(true);
    return new Promise<{ id: string; role: 'system'; content: string; timestamp: number }>((resolve) => {
      setTimeout(() => {
        const newLevel = evolutionLevel + 1;
        setEvolutionLevel(newLevel);
        setIsEvolving(false);
        resolve({
          id: `evolve-${Date.now()}`,
          role: 'system',
          content: `Neural Optimization Complete. Sia has successfully evolved to Version ${3 + (newLevel * 0.1)}. Data processing density has reached new benchmarks. Intelligence parameters updated.`,
          timestamp: Date.now()
        });
      }, 3000);
    });
  }, [evolutionLevel]);

  return { 
    memories, 
    setMemories, 
    userProfile, 
    setUserProfile, 
    evolutionLevel, 
    isEvolving, 
    evolveSystem,
    showMemoryNotice
  };
};
