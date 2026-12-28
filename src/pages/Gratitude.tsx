import { useState, type ComponentProps } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { AnimatePresence, motion, useAnimate } from 'motion/react';
import { db } from '../firebase';
import { useUserCollection } from '../hooks/useUserCollection';

const steps = [
  ['✍️', 'Write', 'one good thing from your day'],
  ['💗', 'Drop', 'it into your jar as a little heart'],
  ['✨', 'Pick', 'a happy memory when you feel low'],
];
const ideas = ['A tasty meal', 'Someone made me smile', 'I finished a task'];
const hearts = ['💗', '💖', '🌸', '💕'];

function Gratitude() {
  const { items, error, uid } = useUserCollection<{ text: string; date: string }>('gratitude');
  const [text, setText] = useState('');
  const [picked, setPicked] = useState('');
  const [failed, setFailed] = useState('');
  const [jar, animate] = useAnimate();
  const memory = items.find((i) => i.id === picked);

  const handleSubmit: ComponentProps<'form'>['onSubmit'] = async (e) => {
    e.preventDefault();
    const note = text.trim();
    if (!note) return;
    setFailed('');
    setPicked('');
    setText('');
    try {
      await addDoc(collection(db, 'users', uid, 'gratitude'), { text: note, date: new Date().toLocaleDateString('en-CA') });
    } catch {
      setText(note);
      setFailed('Could not save. Please try again.');
    }
  };

  const pick = async () => {
    const others = items.filter((i) => i.id !== picked);
    const pool = others.length ? others : items;
    setPicked('');
    await animate(jar.current, { rotate: [0, -10, 10, -7, 7, 0] }, { duration: 0.7 });
    setPicked(pool[Math.floor(Math.random() * pool.length)].id);
  };

  return (
    <div className="space-y-6 text-center">
      <div>
        <h1 className="font-script text-4xl text-rose">Gratitude Jar</h1>
        <p className="mt-2">Collect happy moments, and open one whenever you need a smile.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {steps.map(([icon, title, info], i) => (
          <div key={title} className="rounded-3xl bg-white p-4 shadow-lg shadow-blush/40">
            <p className="text-3xl">{icon}</p>
            <p className="font-bold text-rose">{i + 1}. {title}</p>
            <p className="text-sm">{info}</p>
          </div>
        ))}
      </div>

      <div ref={jar} className="mx-auto w-52">
        <div className="mx-auto h-6 w-32 rounded-lg bg-rose" />
        <div className="flex h-60 flex-wrap-reverse content-start justify-center gap-1 overflow-hidden rounded-[3rem] border-4 border-rose/50 bg-white/60 p-3">
          {items.slice(0, 30).map((item, i) => (
            <motion.span
              key={item.id}
              aria-hidden="true"
              className="text-2xl"
              initial={{ y: -220, rotate: -60 }}
              animate={{ y: 0, rotate: i % 2 ? 12 : -12 }}
              transition={{ type: 'spring', bounce: 0.45, duration: 1 }}
            >
              {hearts[i % hearts.length]}
            </motion.span>
          ))}
        </div>
      </div>
      <p className="font-bold text-rose">
        {items.length === 0 ? 'Your jar is waiting for its first heart' : `${items.length} happy ${items.length === 1 ? 'moment' : 'moments'} inside`}
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input className="min-w-0 flex-1 rounded-full border border-blush bg-white px-4 py-2" aria-label="Something good" placeholder="Today I am grateful for…" maxLength={200} value={text} onChange={(e) => setText(e.target.value)} />
        <button className="rounded-full bg-rose px-5 py-2 font-bold text-white">Drop in 💗</button>
      </form>
      <div className="flex flex-wrap justify-center gap-2">
        {ideas.map((idea) => (
          <button key={idea} onClick={() => setText(idea)} className="rounded-full bg-white px-3 py-1 text-sm">+ {idea}</button>
        ))}
      </div>

      <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} disabled={items.length === 0} onClick={pick} className="rounded-full bg-rose px-6 py-3 font-bold text-white disabled:opacity-50">
        Shake the jar and pick a memory ✨
      </motion.button>
      {(failed || error) && <p role="alert" className="text-red-600">{failed || error}</p>}

      <AnimatePresence>
        {memory && (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, scale: 0.3, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: 'spring', bounce: 0.4 }}
            className="rounded-3xl border-2 border-dashed border-rose bg-white p-8 shadow-lg"
          >
            <p className="text-sm">💌 A happy moment from {memory.date}</p>
            <p className="mt-2 break-words font-script text-3xl text-rose">{memory.text}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gratitude;