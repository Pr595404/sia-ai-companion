import { useState, useEffect, useCallback } from 'react';
import { Message, WorkMode, UserProfile, UserMemory, SiaMood } from '../types';
import { getSiaResponse, getSiaResponseStream } from '../lib/gemini';
import { getLocalSiaResponseStream } from '../lib/siaEngine';
import { SLASH_COMMANDS } from '../constants/commands';

const STORAGE_KEY_MESSAGES = 'sia_messages';

export const useChat = (
  mode: WorkMode,
  userProfile: UserProfile,
  memories: UserMemory[],
  isVoiceEnabled: boolean,
  speak: (text: string) => void,
  updateInteraction: () => void,
  isLocalMode: boolean
) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [siaMood, setSiaMood] = useState<SiaMood>('calm');

  useEffect(() => {
    const savedMessages = localStorage.getItem(STORAGE_KEY_MESSAGES);
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      setMessages([{
        id: 'welcome',
        role: 'assistant',
        content: "Neural Intelligence Link Established. I am Sia, your AI Executive Manager. I am ready to optimize your workflow, manage communications, and provide strategic assistance. All secure channels are active. How shall we proceed today?",
        timestamp: Date.now()
      }]);
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY_MESSAGES, JSON.stringify(messages));
    }
  }, [messages]);

  const executeCommand = useCallback((cmdId: string) => {
    setInput('');
    updateInteraction();

    switch (cmdId) {
      case 'clear':
        if (confirm("Initiate neural memory purge?")) {
          setMessages([{
            id: 'welcome',
            role: 'assistant',
            content: "Neural buffers cleared. Session data purged. I am ready to re-establish intelligence parameters.",
            timestamp: Date.now()
          }]);
          localStorage.removeItem(STORAGE_KEY_MESSAGES);
        }
        break;
      case 'help':
        setMessages(prev => [...prev, {
          id: `help-${Date.now()}`,
          role: 'assistant',
          content: "Sia v3 System Help:\n• Type '/' for commands.\n• Switch modes in header.\n• Voice Link: Enable mic for speech processing.",
          timestamp: Date.now()
        }]);
        break;
      // Other commands can be handled by callback prop if needed or here
    }
  }, [updateInteraction]);

  const sendMessage = useCallback(async (forcedInput?: string) => {
    const textToSend = forcedInput || input;
    if (!textToSend.trim() || isLoading) return;

    updateInteraction();

    if (textToSend.startsWith('/')) {
      const cmd = SLASH_COMMANDS.find(c => c.command === textToSend.split(' ')[0]);
      if (cmd) {
        executeCommand(cmd.id);
        return;
      }
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setSiaMood('thinking');

    try {
      const history = messages.map(m => ({ 
        role: (m.role === 'assistant' ? 'assistant' : 'user') as any,
        content: m.content 
      }));

      const siaMsgId = `sia-${Date.now()}`;
      let accumulatedContent = '';

      if (isLocalMode) {
        setMessages(prev => [...prev, { id: siaMsgId, role: 'assistant', content: '', timestamp: Date.now() }]);
        setIsLoading(false);
        const stream = getLocalSiaResponseStream(textToSend, { lastUserMessage: '', mood: siaMood, userName: userProfile.name });
        
        let moodDetected = false;
        for await (const chunk of stream) {
          let chunkToDisplay = chunk;
          if (!moodDetected && chunk.includes('[MOOD:')) {
            const match = chunk.match(/\[MOOD:(calm|thinking|excited|happy|supportive)\]/);
            if (match) {
              setSiaMood(match[1] as SiaMood);
              chunkToDisplay = chunk.replace(/\[MOOD:(calm|thinking|excited|happy|supportive)\]/, '');
              moodDetected = true;
            }
          }
          accumulatedContent += chunkToDisplay;
          setMessages(prev => prev.map(m => m.id === siaMsgId ? { ...m, content: accumulatedContent } : m));
        }
      } else {
        const initialResponse = await getSiaResponse(textToSend, history, mode, userProfile, memories);
        let mapQuery = '';
        if (initialResponse.functionCalls) {
          mapQuery = (initialResponse.functionCalls as any[]).find(c => c.name === 'search_location')?.args.query || '';
        }

        setMessages(prev => [...prev, {
          id: siaMsgId,
          role: 'assistant',
          content: '',
          timestamp: Date.now(),
          mapQuery: mapQuery || undefined
        }]);

        setIsLoading(false);
        const stream = getSiaResponseStream(textToSend, history, mode, userProfile, memories);
        
        let moodDetected = false;
        for await (const chunk of stream) {
          let chunkToDisplay = chunk;
          if (!moodDetected && chunk.includes('[MOOD:')) {
            const match = chunk.match(/\[MOOD:(calm|thinking|excited|happy|supportive)\]/);
            if (match) {
              setSiaMood(match[1] as SiaMood);
              chunkToDisplay = chunk.replace(/\[MOOD:(calm|thinking|excited|happy|supportive)\]/, '');
              moodDetected = true;
            }
          }
          accumulatedContent += chunkToDisplay;
          setMessages(prev => prev.map(m => m.id === siaMsgId ? { ...m, content: accumulatedContent } : m));
          
          // Realistic typing pause
          const pauseBase = mode === 'friendly' ? 1.5 : 1;
          if (chunk.includes('.') || chunk.includes('!')) await new Promise(r => setTimeout(r, 400 * pauseBase));
          else await new Promise(r => setTimeout(r, 30 * pauseBase));
        }
      }

      if (isVoiceEnabled) {
        speak(accumulatedContent);
      }
      setSiaMood('calm');
    } catch (error) {
      console.error("Chat Error:", error);
      setIsLoading(false);
      setSiaMood('calm');
    }
  }, [input, isLoading, messages, mode, isVoiceEnabled, userProfile, memories, siaMood, updateInteraction, isLocalMode, executeCommand, speak]);

  return { messages, setMessages, input, setInput, isLoading, siaMood, setSiaMood, sendMessage };
};
