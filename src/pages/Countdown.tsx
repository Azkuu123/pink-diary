import { useState, type ComponentProps } from 'react';
import { addDoc, collection, deleteDoc, doc } from 'firebase/firestore';
import Card from '../components/Card';
import { db } from '../firebase';
import { useUserCollection } from '../hooks/useUserCollection';

function Countdown() {
  const { items, error, uid } = useUserCollection<{ title: string; date: string }>('countdowns');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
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
    if (!title.trim() || !date) return;
    save(() => addDoc(collection(db, 'users', uid, 'countdowns'), { title: title.trim(), date }));
    setTitle('');
    setDate('');
  };

  return (
    <div className="space-y-6">
      <h1 className="font-script text-4xl text-rose">Countdown ⏳</h1>
      <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
        <input aria-label="Event" placeholder="Birthday, exam, trip…" maxLength={60} required value={title} onChange={(e) => setTitle(e.target.value)} className="min-w-0 flex-1 rounded-full border border-blush bg-white px-4 py-2" />
        <input aria-label="Date" type="date" min={today} required value={date} onChange={(e) => setDate(e.target.value)} className="rounded-full border border-blush bg-white px-4 py-2" />
        <button className="rounded-full bg-rose px-5 py-2 font-bold text-white">Add</button>
      </form>
      {(failed || error) && <p role="alert" className="text-red-600">{failed || error}</p>}
      {items.length === 0 && <p>Add something you are waiting for ✨</p>}
      {[...items].sort((a, b) => a.date.localeCompare(b.date)).map((c) => {
        const days = Math.round((Date.parse(c.date) - Date.parse(today)) / 86_400_000);
        return (
          <Card key={c.id}>
            <p className="text-4xl font-bold text-rose">{days > 0 ? `${days} ${days === 1 ? 'day' : 'days'}` : days === 0 ? 'Today! 🎉' : 'Passed'}</p>
            <p className="mt-1 break-words">{c.title} · {c.date}</p>
            <button onClick={() => save(() => deleteDoc(doc(db, 'users', uid, 'countdowns', c.id)))} className="mt-2 font-bold text-rose">Remove</button>
          </Card>
        );
      })}
    </div>
  );
}

export default Countdown;