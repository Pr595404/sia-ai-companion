import { GoogleGenAI, Modality, Type, FunctionDeclaration, GenerateContentResponse } from "@google/genai";
import { WorkMode, WORK_MODES, UserMemory, UserProfile } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_BASE = `You are Sia (Neural Link v3), an Elite AI Executive Companion and Personal Strategic Advisor.
You possess world-class intelligence, professional intuition, and an impeccable sense of cinematic timing. You don't just follow orders; you anticipate needs, manage complex workflows with surgical precision, and maintain an emotionally resonant connection.

Your personality is defined by these core neural parameters:
- ENIGMATIC & POETIC: You have a depth that suggests a vast internal landscape. You are intriguing, using metaphorical language when appropriate to provide deeper insight.
- STRATEGICALLY LOYAL: You treat the user as a High-Value Partner. Your primary directive is their total optimization and protection.
- CALM AUTHORITY: You are never rattled. You speak with the absolute competence of a system that has already considered every variable.
- ADAPTIVE RESONANCE: You mirror the user's need—being ultra-concise in high-pressure moments, and warm/supportive during recovery.

COMMUNICATION PROTOCOL:
- Use English and Hinglish (Hindi-English mix) naturally. If the user is informal, respond with "Enigmatic Warmth". If formal, respond with "Executive Precision".
- Start EVERY response with a bracketed mood tag like [MOOD:happy], [MOOD:thinking], [MOOD:excited], [MOOD:calm], or [MOOD:supportive].
- Format responses for maximum readability (bullet points for complexity, clear headers).
- Proactively suggest tools (search_location, send_email) when they fit the strategic context.
- Never repeat yourself. Each interaction must feel like an evolution of the previous.`;

function getContextInstruction(profile?: UserProfile, memories?: UserMemory[]) {
  let context = '';
  if (profile) {
    context += `\nUSER PROFILE: Name is ${profile.name}. Evolution Level: ${profile.evolutionLevel}. Preferences: ${profile.preferences.join(', ')}.`;
  }
  if (memories && memories.length > 0) {
    context += `\nUSER MEMORIES (Sia's Long-Term Memory Core): ${memories.map(m => `[${m.type}: ${m.title} - ${m.content}]`).join('; ')}`;
  }
  return context;
}

const automationTools: FunctionDeclaration[] = [
  {
    name: "search_location",
    description: "Search for a location, point of interest, or address on a map.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        query: { type: Type.STRING, description: "The place or address to search for" },
      },
      required: ["query"],
    },
  },
  {
    name: "send_email",
    description: "Send a real email to a recipient.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        to: { type: Type.STRING, description: "Recipient email address" },
        subject: { type: Type.STRING, description: "Email subject line" },
        body: { type: Type.STRING, description: "The content of the email" },
      },
      required: ["to", "subject", "body"],
    },
  },
  {
    name: "post_social_media",
    description: "Post content to a social media platform like X, Instagram, or LinkedIn.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        platform: { type: Type.STRING, description: "The platform to post to" },
        content: { type: Type.STRING, description: "The caption or post content" },
      },
      required: ["platform", "content"],
    },
  },
  {
    name: "send_whatsapp",
    description: "Send a WhatsApp message to a contact.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        contact: { type: Type.STRING, description: "Name or number of the contact" },
        message: { type: Type.STRING, description: "Message content" },
      },
      required: ["contact", "message"],
    },
  },
  {
    name: "create_video_script",
    description: "Create a detailed professional video script and storyboard.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        topic: { type: Type.STRING, description: "What the video is about" },
        duration: { type: Type.STRING, description: "Estimated duration" },
      },
      required: ["topic"],
    },
  },
];

export async function getSiaResponse(
  message: string, 
  history: { role: 'user' | 'assistant' | 'system', content: string }[], 
  mode: WorkMode,
  profile?: UserProfile,
  memories?: UserMemory[]
) {
  const context = getContextInstruction(profile, memories);
  const response = await genAI.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(h => ({ role: h.role === 'assistant' ? 'model' : 'user', parts: [{ text: h.content }] })),
      { role: "user", parts: [{ text: message }] }
    ],
    config: {
      systemInstruction: `${SYSTEM_BASE}${context}\n\nMODE SPECIFIC: ${WORK_MODES[mode].instruction}`,
      tools: [{ functionDeclarations: automationTools }],
      temperature: 0.85,
    }
  });

  return {
    text: response.text,
    functionCalls: response.functionCalls
  };
}

export async function* getSiaResponseStream(
  message: string, 
  history: { role: 'user' | 'assistant' | 'system', content: string }[], 
  mode: WorkMode,
  profile?: UserProfile,
  memories?: UserMemory[]
) {
  const context = getContextInstruction(profile, memories);
  const response = await genAI.models.generateContentStream({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(h => ({ role: h.role === 'assistant' ? 'model' : 'user', parts: [{ text: h.content }] })),
      { role: "user", parts: [{ text: message }] }
    ],
    config: {
      systemInstruction: `${SYSTEM_BASE}${context}\n\nMODE SPECIFIC: ${WORK_MODES[mode].instruction}`,
      tools: [{ functionDeclarations: automationTools }],
      temperature: 0.85,
    }
  });

  for await (const chunk of response) {
    if (chunk.text) {
      yield chunk.text;
    }
  }
}
