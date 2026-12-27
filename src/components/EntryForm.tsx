import { useState, type ComponentProps } from 'react';
import { addDoc, collection, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import type { Entry } from '../hooks/useEntries';
import Card from './Card';

interface EntryFormProps {
  uid: string;
  entry: Entry | null;
  onDone: () => void;
}

const input = 'w-full rounded-2xl border border-blush px-4 py-2';

function EntryForm({ uid, entry, onDone }: EntryFormProps) {
  const [title, setTitle] = useState(entry?.title ?? '');
  const [text, setText] = useState(entry?.text ?? '');
  const [date, setDate] = useState(entry?.date ?? new Date().toLocaleDateString('en-CA'));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit: ComponentProps<'form'>['onSubmit'] = async (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) {
      setError('Please add a title and some text.');
      return;
    }
    setBusy(true);
    const data = { title: title.trim(), text: text.trim(), date };
    try {
      if (entry) {
        await updateDoc(doc(db, 'users', uid, 'entries', entry.id), data);
      } else {
        await addDoc(collection(db, 'users', uid, 'entries'), data);
      }
      onDone();
    } catch {
      setError('Could not save. Please try again.');
      setBusy(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className={input} aria-label="Title" placeholder="Title" maxLength={100} required value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className={input} aria-label="Date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
        <textarea className={input} aria-label="Your story" placeholder="Dear diary…" rows={5} maxLength={5000} required value={text} onChange={(e) => setText(e.target.value)} />
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button disabled={busy} className="rounded-full bg-rose px-5 py-2 font-bold text-white disabled:opacity-50">
          {entry ? 'Update entry' : 'Save entry'}
        </button>
        {entry && (
          <button type="button" onClick={onDone} className="ml-3 font-bold text-rose">
            Cancel
          </button>
        )}
      </form>
    </Card>
  );
}

export default EntryForm;