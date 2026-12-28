import { useEffect, useRef, useState } from 'react';

interface Recognition {
  lang: string;
  continuous: boolean;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}
type RecognitionClass = new () => Recognition;

const w = window as unknown as { SpeechRecognition?: RecognitionClass; webkitSpeechRecognition?: RecognitionClass };
const Speech = w.SpeechRecognition ?? w.webkitSpeechRecognition;

function VoiceButton({ onText }: { onText: (text: string) => void }) {
  const [listening, setListening] = useState(false);
  const ref = useRef<Recognition | null>(null);

  useEffect(() => () => ref.current?.stop(), []);

  if (!Speech) return null;

  const toggle = () => {
    if (listening) return ref.current?.stop();
    const recognition = new Speech();
    recognition.lang = 'en-US';
    recognition.continuous = true;
    recognition.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) onText(e.results[i][0].transcript.trim());
    };
    recognition.onend = () => setListening(false);
    ref.current = recognition;
    recognition.start();
    setListening(true);
  };

  return (
    <button type="button" onClick={toggle} className={`rounded-full px-4 py-2 text-sm font-bold ${listening ? 'animate-pulse bg-rose text-white' : 'bg-baby text-rose'}`}>
      {listening ? '⏹ Stop listening' : '🎙️ Speak your story'}
    </button>
  );
}

export default VoiceButton;