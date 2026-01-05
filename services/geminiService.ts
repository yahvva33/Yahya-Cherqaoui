import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { processPcmAudio } from "./audioUtils";

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- Chat Service ---
export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are Nexus, a helpful, intelligent, and concise AI assistant.",
    },
  });
};

// --- Vision Service ---
export const analyzeImage = async (
  base64Image: string, 
  mimeType: string, 
  prompt: string
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt || "Describe this image in detail.",
          },
        ],
      },
    });
    
    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Vision API Error:", error);
    throw error;
  }
};

// --- Speech Service ---
export const generateSpeech = async (
  text: string,
  voiceName: string = 'Kore'
): Promise<AudioBuffer | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (!base64Audio) {
      throw new Error("No audio data received from model.");
    }

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    return await processPcmAudio(base64Audio, audioContext);

  } catch (error) {
    console.error("TTS API Error:", error);
    throw error;
  }
};

export const transcribeAudio = async (
  base64Audio: string,
  mimeType: string = 'audio/webm'
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Audio,
              mimeType: mimeType,
            },
          },
          {
            text: "Transcribe the spoken audio into text. Output only the raw transcription without any additional text or labels.",
          },
        ],
      },
    });
    return response.text || "";
  } catch (error) {
    console.error("Transcription API Error:", error);
    throw error;
  }
};