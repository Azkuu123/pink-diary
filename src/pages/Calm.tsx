import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const phases = ['Breathe in', 'Hold', 'Breathe out'];

function Calm() {
  const [step, setStep] = useState(-1);
  const running = step >= 0;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setStep((s) => s + 1), 4000);
    return () => clearInterval(timer);
  }, [running]);

  const phase = step % 3;

  return (
    <div className="space-y-8 text-center">
      <h1 className="font-script text-4xl text-rose">Calm Corner 🫧</h1>
      <p>Follow the bubble for a minute and let your mind slow down.</p>
      <div className="flex h-72 items-center justify-center">
        <motion.div
          animate={{ scale: running && phase < 2 ? 1 : 0.55 }}
          transition={{ duration: 4, ease: 'easeInOut' }}
          className="flex h-64 w-64 items-center justify-center rounded-full border-8 border-blush bg-white font-script text-3xl text-rose shadow-2xl shadow-blush"
        >
          {running ? phases[phase] : 'Ready?'}
        </motion.div>
      </div>
      <button onClick={() => setStep(running ? -1 : 0)} className="rounded-full bg-rose px-8 py-3 font-bold text-white">
        {running ? 'Stop' : 'Start breathing'}
      </button>
    </div>
  );
}

export default Calm;