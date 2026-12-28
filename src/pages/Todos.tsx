import { useState, type ComponentProps } from 'react';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import Card from '../components/Card';
import { db } from '../firebase';
import { useUserCollection } from '../hooks/useUserCollection';

function Todos() {
  const { items, error, uid } = useUserCollection<{ text: string; done: boolean }>('todos');
  const [text, setText] = useState('');
  const [failed, setFailed] = useState('');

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
    if (!text.trim()) return;
    save(() => addDoc(collection(db, 'users', uid, 'todos'), { text: text.trim(), done: false }));
    setText('');
  };

  return (
    <div className="space-y-6">
      <h1 className="font-script text-4xl text-rose">To-Do & Goals</h1>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input className="min-w-0 flex-1 rounded-full border border-blush bg-white px-4 py-2" aria-label="New task" placeholder="Add a task or goal" maxLength={100} value={text} onChange={(e) => setText(e.target.value)} />
        <button className="rounded-full bg-rose px-5 py-2 font-bold text-white">Add</button>
      </form>
      {(failed || error) && <p role="alert" className="text-red-600">{failed || error}</p>}
      <Card>
        {items.length === 0 && <p>Nothing here yet 🌷</p>}
        {[...items].sort((a, b) => Number(a.done) - Number(b.done)).map((t) => (
          <div key={t.id} className="flex items-center gap-3 py-2">
            <input type="checkbox" className="h-5 w-5" aria-label={t.text} checked={t.done} onChange={() => save(() => updateDoc(doc(db, 'users', uid, 'todos', t.id), { done: !t.done }))} />
            <span className={`flex-1 break-words ${t.done ? 'line-through opacity-60' : ''}`}>{t.text}</span>
            <button className="font-bold text-rose" onClick={() => save(() => deleteDoc(doc(db, 'users', uid, 'todos', t.id)))}>Remove</button>
          </div>
        ))}
      </Card>
    </div>
  );
}

export default Todos;