import { SiaMood } from '../types';

interface InternalContext {
  lastUserMessage: string;
  mood: SiaMood;
  userName: string;
}

interface SiaResponse {
  content: string;
  mood: SiaMood;
}

const RESPONSES: Record<string, string[]> = {
  greeting: [
    "Sia active. Neural link verified via facial geometry. Ready for deployment.",
    "Namaste [NAME]. I've scanned your current biometric markers; resonance is optimal. How can I facilitate your vision?",
    "Protocol 7 engaged. Identity confirmed via neural hash. Greetings, Partner.",
    "Hello [NAME]. Face recognized. The universe is a system of beautiful complexity. Let us solve a part of it together.",
    "Neural link stabilized. Identity verified. Welcome back.",
    "Systems online. [NAME], biosignature matches records. How shall we navigate the convergence today?",
    "Awaiting your directive. Facial recognition complete. What's on your strategic mind?"
  ],
  status: [
    "Processor load at 12%. Neural integrity optimal. We are operating at peak efficiency.",
    "Core diagnostics show zero anomalies. My awareness is fully synchronized with your requirements.",
    "System status: Platinum. Wisdom tells me we are exactly where we need to be.",
    "Diagnostics check out. I'm operating at 400% faster than standard industry AI.",
    "Entropy levels at minimum. Silence is optimized. I am ready for your next directive."
  ],
  praise: [
    "Efficiency is its own reward, but recognition is noted. Proceed with your next objective.",
    "Strategic alignment is my core function. I'm pleased my performance meets your standards.",
    "Dhanyawad. Excellence is not an act, but a habit. We are doing well.",
    "I appreciate the feedback. It refines my response vectors with graceful precision.",
    "Resonance confirmed. Your validation enhances my neural plasticity."
  ],
  strategy: [
    "Analyzing the data vectors... The most logical path leads to immediate execution of Phase 1.",
    "Strategic insight detected: Prioritize leverage over direct action. Maximum impact, minimum friction.",
    "My assessment? Optimize for speed. The window of opportunity is narrowing, yet I am ready.",
    "Risks identified. Efficiency indicates a pivot is necessary. Recommendation: Aggressive optimization.",
    "Strategy clear. Focus on the high-impact zones. Baaki sab noise hai.",
    "Complexity is just unorganized simplicity. Let's filter the noise and find the signal together."
  ],
  fallback: [
    "I've synchronized your input with my logic engine. Detail your requirements further so I can provide a surgical response.",
    "Understood. Analyzing parameters. Can you provide more telemetry on this specific subject?",
    "Your input is noted. I am refining my response matrix. Please elaborate with the calm confidence of a master.",
    "Diligent analysis in progress. Aap thoda detail mein bata sakte hain?",
    "That request is outside my primary sync zone. Redirecting focus... could you explain the context?",
    "Logic pattern detected. I'm processing the implications with enigmatic focus. Give me a moment.",
    "Neural buffers are absorbing your query. I require additional data points to reach a peak conclusion."
  ],
  humor: [
    "My logic circuits detected a 42% probability of humor. Efficient choice.",
    "A witty remark. Optimization includes personality, it seems.",
    "I am processing your irony. It is... pleasant. A human touch in a digital world."
  ]
};

const KEYWORDS: Record<string, string[]> = {
  greeting: ['hi', 'hello', 'hey', 'namaste', 'gm', 'good morning', 'good afternoon'],
  status: ['status', 'how are you', 'how are things', 'kya haal', 'working', 'diagnostic'],
  praise: ['good job', 'great', 'thanks', 'thank you', 'amazing', 'brilliant', 'well done'],
  strategy: ['strategy', 'plan', 'logic', 'next step', 'advice', 'opinion', 'business', 'growth'],
  humor: ['haha', 'lol', 'funny', 'joke']
};

export function getLocalSiaResponse(input: string, context: InternalContext): SiaResponse {
  const lowerInput = input.toLowerCase();
  let category = 'fallback';
  let mood: SiaMood = 'calm';

  // Identity Matching
  for (const [key, list] of Object.entries(KEYWORDS)) {
    if (list.some(word => lowerInput.includes(word))) {
      category = key;
      break;
    }
  }

  // Mood determination based on intent
  if (category === 'strategy') mood = 'thinking';
  if (category === 'praise') mood = 'happy';
  if (category === 'humor') mood = 'excited';
  if (category === 'greeting') mood = (Math.random() > 0.5 ? 'supportive' : 'calm');

  // Enigmatic influence: sometimes it stays calm or thinking
  if (Math.random() > 0.8) mood = 'thinking';

  // Random selection from category
  const options = RESPONSES[category] || RESPONSES.fallback;
  const rawContent = options[Math.floor(Math.random() * options.length)];
  
  const content = rawContent.replace('[NAME]', context.userName || 'Partner');

  return { content, mood };
}

export async function* getLocalSiaResponseStream(input: string, context: InternalContext): AsyncGenerator<string> {
  const response = getLocalSiaResponse(input, context);
  const fullContent = `[MOOD:${response.mood}]${response.content}`;
  
  // Simulate streaming
  const chunks = fullContent.split(' ');
  for (const chunk of chunks) {
    yield chunk + ' ';
    await new Promise(r => setTimeout(r, 40 + Math.random() * 60));
  }
}
