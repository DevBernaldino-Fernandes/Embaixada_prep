// Text-to-Speech (TTS) helper utilizing the native Web Speech API (window.speechSynthesis)

export interface TTSConfig {
  pitch?: number;
  rate?: number;
  volume?: number;
}

// Helper to wait for voices to load in browsers where it is asynchronous
export function getAvailableVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    let voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    
    const handleVoicesChanged = () => {
      voices = window.speechSynthesis.getVoices();
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      resolve(voices);
    };
    
    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
    
    // Fallback if the event never fires
    setTimeout(() => {
      resolve(window.speechSynthesis.getVoices());
    }, 1000);
  });
}

// Select the best female English voice
export async function getBestFemaleEnglishVoice(): Promise<SpeechSynthesisVoice | null> {
  const voices = await getAvailableVoices();
  
  // Prefer common female voice names in English
  const femaleKeywords = ['samantha', 'zira', 'karen', 'victoria', 'hazel', 'moira', 'tessa', 'susan', 'female', 'google us english'];
  
  const englishVoices = voices.filter(v => v.lang.toLowerCase().startsWith('en'));
  
  if (englishVoices.length === 0) return null;
  
  // Try to find one with a female keyword
  for (const keyword of femaleKeywords) {
    const found = englishVoices.find(v => v.name.toLowerCase().includes(keyword));
    if (found) return found;
  }
  
  // Fallback to any English voice
  return englishVoices[0];
}

// Select a Portuguese voice (for flashcard translation reading)
export async function getPortugueseVoice(): Promise<SpeechSynthesisVoice | null> {
  const voices = await getAvailableVoices();
  const portugueseVoices = voices.filter(v => v.lang.toLowerCase().startsWith('pt'));
  
  if (portugueseVoices.length === 0) return null;
  
  // Prefer Portuguese from Portugal if available, otherwise any PT
  const ptPT = portugueseVoices.find(v => v.lang.toLowerCase() === 'pt-pt');
  return ptPT || portugueseVoices[0];
}

// Speak text in English with a professional, clear female voice
export async function speakEnglish(text: string, config: TTSConfig = {}): Promise<void> {
  // Cancel any ongoing speaking first
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = await getBestFemaleEnglishVoice();
  
  if (voice) {
    utterance.voice = voice;
  }
  
  utterance.lang = 'en-US';
  utterance.pitch = config.pitch ?? 1.05; // Slightly higher pitch often sounds more feminine and clear
  utterance.rate = config.rate ?? 0.9;   // Slower rate is excellent for learning pronunciation
  utterance.volume = config.volume ?? 1.0;
  
  window.speechSynthesis.speak(utterance);
}

// Speak dual-language (e.g. English word, pause, then Portuguese translation)
export async function speakDualLanguage(englishText: string, portugueseText: string, config: TTSConfig = {}): Promise<void> {
  window.speechSynthesis.cancel();
  
  // 1. English Utterance
  const engUtterance = new SpeechSynthesisUtterance(englishText);
  const engVoice = await getBestFemaleEnglishVoice();
  if (engVoice) engUtterance.voice = engVoice;
  engUtterance.lang = 'en-US';
  engUtterance.pitch = config.pitch ?? 1.05;
  engUtterance.rate = config.rate ?? 0.85;
  
  // 2. Portuguese Utterance
  const ptUtterance = new SpeechSynthesisUtterance(portugueseText);
  const ptVoice = await getPortugueseVoice();
  if (ptVoice) ptUtterance.voice = ptVoice;
  ptUtterance.lang = 'pt-PT';
  ptUtterance.pitch = 1.0;
  ptUtterance.rate = 0.95;
  
  // Chain them
  window.speechSynthesis.speak(engUtterance);
  
  // Use a small manual delay or standard queue speaking
  window.speechSynthesis.speak(ptUtterance);
}
