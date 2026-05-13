/**
 * Utility to play PCM audio returned by Gemini TTS (24000Hz)
 */
export async function playBase64Audio(base64Data: string) {
  try {
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Gemini TTS returns raw PCM (16-bit, mono, 24000Hz)
    // We need to convert it to a Float32Array for Web Audio API
    const int16Array = new Int16Array(bytes.buffer);
    const float32Array = new Float32Array(int16Array.length);
    for (let i = 0; i < int16Array.length; i++) {
      float32Array[i] = int16Array[i] / 32768.0;
    }

    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const buffer = audioCtx.createBuffer(1, float32Array.length, 24000);
    buffer.getChannelData(0).set(float32Array);

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(audioCtx.destination);
    
    return new Promise<void>((resolve) => {
      source.onended = () => {
        audioCtx.close();
        resolve();
      };
      source.start();
    });
  } catch (error) {
    console.error("Audio playback error:", error);
  }
}
