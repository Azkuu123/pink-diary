import { useState, type ComponentProps } from 'react';
import { addDoc, collection, deleteDoc, doc } from 'firebase/firestore';
import Card from '../components/Card';
import ConfirmModal from '../components/ConfirmModal';
import { db } from '../firebase';
import { useUserCollection } from '../hooks/useUserCollection';

const input = 'w-full rounded-2xl border border-blush bg-white px-4 py-2';

function Capsule() {
  const { items, error, uid } = useUserCollection<{ title: string; message: string; openDate: string }>('capsules');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [openDate, setOpenDate] = useState('');
  const [failed, setFailed] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const today = new Date().toLocaleDateString('en-CA');

  const handleSubmit: ComponentProps<'form'>['onSubmit'] = async (e) => {
    e.preventDefault();
    if (!title.trim() || !message.trim() || openDate <= today) {
      setFailed('Add a title, a letter and a future date.');
      return;
    }
    setFailed('');
    try {
      await addDoc(collection(db, 'users', uid, 'capsules'), { title: title.trim(), message: message.trim(), openDate });
      setTitle('');
      setMessage('');
      setOpenDate('');
    } catch {
      setFailed('Could not save your letter.');
    }
  };

  const remove = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'users', uid, 'capsules', id));
    } catch {
      setFailed('Could not delete the letter.');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-script text-4xl text-rose">Time Capsule 💌</h1>
      <p>Write to your future self. The letter stays sealed until the date you choose.</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className={input} aria-label="Title" placeholder="Title" maxLength={100} required value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className={input} aria-label="Letter" placeholder="Dear future me…" rows={5} maxLength={5000} required value={message} onChange={(e) => setMessage(e.target.value)} />
        <label className="block">Open on <input className={input} type="date" required value={openDate} onChange={(e) => setOpenDate(e.target.value)} /></label>
        <button className="rounded-full bg-rose px-5 py-2 font-bold text-white">Seal letter</button>
      </form>
      {(failed || error) && <p role="alert" className="text-red-600">{failed || error}</p>}

      {[...items].sort((a, b) => a.openDate.localeCompare(b.openDate)).map((c) => (
        <Card key={c.id}>
          <h2 className="font-bold text-rose">{c.openDate <= today ? '💌' : '🔒'} {c.title}</h2>
          <p className="mt-2 whitespace-pre-wrap break-words">
            {c.openDate <= today ? c.message : `Sealed until ${c.openDate}`}
          </p>
          <button onClick={() => setDeleteId(c.id)} className="mt-3 font-bold text-rose">Delete</button>
        </Card>
      ))}

      <ConfirmModal
        open={deleteId !== null}
        message="Delete this letter?"
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          remove(deleteId!);
          setDeleteId(null);
        }}
      />
    </div>
  );
}

export default Capsule;