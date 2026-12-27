import { useState } from 'react';
import { deleteDoc, doc, setDoc } from 'firebase/firestore';
import Card from '../components/Card';
import { db } from '../firebase';
import { useUserCollection } from '../hooks/useUserCollection';

const quotes = [
  'Be gentle with yourself today.',
  'Small steps still move you forward.',
  'Your story is worth writing down.',
  'You are allowed to bloom slowly.',
  'You are enough as you are.',
  'Rest is part of the journey.',
];

const random = () => Math.floor(Math.random() * quotes.length);

function Quotes() {
  const [index, setIndex] = useState(random);
  const { items, error, uid } = useUserCollection<{ text: string }>('favorites');
  const [failed, setFailed] = useState('');
  const isSaved = items.some((f) => f.id === String(index));

  const toggle = async (id: string, text: string, saved: boolean) => {
    const ref = doc(db, 'users', uid, 'favorites', id);
    try {
      await (saved ? deleteDoc(ref) : setDoc(ref, { text }));
    } catch {
      setFailed('Could not update favorites.');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <p className="font-script text-3xl text-rose">{quotes[index]}</p>
        <div className="mt-4 flex gap-4 font-bold">
          <button onClick={() => setIndex(random())}>New quote ✨</button>
          <button onClick={() => toggle(String(index), quotes[index], isSaved)}>
            {isSaved ? '♥ Saved' : '♡ Favorite'}
          </button>
        </div>
      </Card>
      <h2 className="font-bold text-rose">Favorite quotes</h2>
      {(failed || error) && <p role="alert" className="text-red-600">{failed || error}</p>}
      {items.length === 0 && <p>No favorites yet.</p>}
      {items.map((f) => (
        <Card key={f.id}>
          <p>{f.text}</p>
          <button onClick={() => toggle(f.id, f.text, true)} className="mt-2 font-bold text-rose">Remove</button>
        </Card>
      ))}
    </div>
  );
}

export default Quotes;