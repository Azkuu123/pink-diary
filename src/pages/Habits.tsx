import { useState, type ComponentProps } from 'react';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { motion } from 'motion/react';
import Card from '../components/Card';
import { db } from '../firebase';
import { useUserCollection } from '../hooks/useUserCollection';

function Habits() {
  const { items, error, uid } = useUserCollection<{ name: string; days: string[] }>('habits');
  const [name, setName] = useState('');
  const [failed, setFailed] = useState('');
  const today = new Date().toLocaleDateString('en-CA');

  const save = async (action: () => Promise<unknown>) => {
    setFailed('');
    try {
      await action();
    } catch {
      setFailed('Could not save your change.');
    }
  };

  const handleSubmit: ComponentProps<'form'>['onSubmit'] = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    save(() => addDoc(collection(db, 'users', uid, 'habits'), { name: name.trim(), days: [] }));
    setName('');
  };

  return (
    <div className="space-y-6">
      <h1 className="font-script text-4xl text-rose">Habit Garden 🌱</h1>
      <p>Water your flower each day you keep the habit. It blooms after 7 days.</p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input aria-label="New habit" placeholder="Drink water, read, walk…" maxLength={50} value={name} onChange={(e) => setName(e.target.value)} className="min-w-0 flex-1 rounded-full border border-blush bg-white px-4 py-2" />
        <button className="rounded-full bg-rose px-5 py-2 font-bold text-white">Plant</button>
      </form>
      {(failed || error) && <p role="alert" className="text-red-600">{failed || error}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((h) => {
          const count = h.days.length;
          const done = h.days.includes(today);
          const flower = count === 0 ? '🌱' : count < 3 ? '🌿' : count < 7 ? '🌷' : '🌸';
          const days = done ? h.days.filter((d) => d !== today) : [...h.days, today].slice(-365);
          return (
            <Card key={h.id}>
              <div className="text-center">
                <motion.p key={flower} initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-6xl">{flower}</motion.p>
                <h2 className="mt-2 break-words font-bold text-rose">{h.name}</h2>
                <p className="text-sm">{count} {count === 1 ? 'day' : 'days'}</p>
                <button onClick={() => save(() => updateDoc(doc(db, 'users', uid, 'habits', h.id), { days }))} className="mt-3 rounded-full bg-rose px-4 py-2 text-sm font-bold text-white">
                  {done ? '✓ Watered today' : 'Water 💧'}
                </button>
                <button onClick={() => save(() => deleteDoc(doc(db, 'users', uid, 'habits', h.id)))} className="ml-3 text-sm text-rose underline">Remove</button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default Habits;