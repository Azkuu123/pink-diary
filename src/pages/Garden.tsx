import { useState } from 'react';
import { motion } from 'motion/react';
import { useEntries } from '../hooks/useEntries';

const flowers: Record<string, string> = {
  Happy: '🌻', Sad: '🌷', Excited: '🌺', Calm: '🌼', Anxious: '🌿', Grateful: '🌸', Tired: '🍃',
};

function Garden() {
  const { entries } = useEntries();
  const [picked, setPicked] = useState('');
  const entry = entries.find((e) => e.id === picked);

  return (
    <div className="space-y-4 text-center">
      <h1 className="font-script text-4xl text-rose">Mood Garden 🌷</h1>
      <p>Every diary entry grows one flower. Tap a flower to see its story.</p>
      <div className="flex min-h-72 flex-wrap items-end justify-center gap-3 rounded-3xl border-b-16 border-rose/40 bg-white p-5">
        {entries.length === 0 && <p className="self-center">Write an entry to plant your first flower 🌱</p>}
        {entries.slice(0, 40).map((e, i) => (
          <motion.button
            key={e.id}
            aria-label={`${e.mood ?? 'No mood'}: ${e.title}`}
            onClick={() => setPicked(e.id)}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.4 }}
            transition={{ type: 'spring', delay: i * 0.1 }}
          >
            <motion.span
              className="inline-block text-5xl"
              animate={{ rotate: [-8, 8, -8] }}
              transition={{ duration: 2 + (i % 3), repeat: Infinity }}
            >
              {flowers[e.mood ?? ''] ?? '🌱'}
            </motion.span>
          </motion.button>
        ))}
      </div>
      {entry && (
        <motion.p key={entry.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-white p-4 font-bold text-rose">
          {entry.date} · {entry.mood ?? 'No mood'} · {entry.title}
        </motion.p>
      )}
    </div>
  );
}

export default Garden;