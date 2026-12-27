import { useState, type ComponentProps } from 'react';
import { addDoc, collection, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { useUserCollection } from '../hooks/useUserCollection';
import ConfirmModal from '../components/ConfirmModal';

interface Memory {
  url: string;
  caption: string;
  date: string;
}

const input = 'w-full rounded-full border border-blush bg-white px-4 py-2';

function Gallery() {
  const { items, error, uid } = useUserCollection<Memory>('memories');
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState('');
  const [date, setDate] = useState(new Date().toLocaleDateString('en-CA'));
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSubmit: ComponentProps<'form'>['onSubmit'] = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!file || !file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
      setMessage('Please choose an image under 5 MB.');
      return;
    }
    if (!caption.trim()) {
  setMessage('Please add a caption.');
  return;
}
    setBusy(true);
    setMessage('');
    try {
      const body = new FormData();
      body.append('file', file);
      body.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: 'POST', body },
      );
      if (!res.ok) throw new Error('Upload failed');
      const { secure_url } = await res.json();
      await addDoc(collection(db, 'users', uid, 'memories'), { url: secure_url, caption: caption.trim(), date });
      form.reset();
      setFile(null);
      setCaption('');
    } catch {
      setMessage('Upload failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    
    try {
      await deleteDoc(doc(db, 'users', uid, 'memories', id));
    } catch {
      setMessage('Could not remove the memory.');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-script text-4xl text-rose">Memory Gallery</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className={input} aria-label="Photo" type="file" accept="image/*" required onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        <input className={input} aria-label="Caption" placeholder="Caption" maxLength={100} required value={caption} onChange={(e) => setCaption(e.target.value)} />
        <input className={input} aria-label="Date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
        <button disabled={busy} className="rounded-full bg-rose px-5 py-2 font-bold text-white disabled:opacity-50">
          {busy ? 'Uploading…' : 'Add memory'}
        </button>
      </form>
      {(message || error) && <p role="alert" className="text-red-600">{message || error}</p>}
      {items.length === 0 && <p>No memories yet 🌷</p>}
      <div className="grid gap-6 sm:grid-cols-2">
        {[...items].sort((a, b) => b.date.localeCompare(a.date)).map((m) => (
          <figure key={m.id} className="rounded-lg bg-white p-3 shadow-lg transition odd:-rotate-1 even:rotate-1 hover:rotate-0">
            <img src={m.url} alt={m.caption} className="h-56 w-full object-cover" />
            <figcaption className="mt-2 font-script text-2xl">{m.caption}</figcaption>
            <p className="text-sm">{m.date}</p>
            <button onClick={() => setDeleteId(m.id)} className="font-bold text-rose">Remove</button>
          </figure>
        ))}
      </div>
      <ConfirmModal
  open={deleteId !== null}
  message="Delete this item?"
  onCancel={() => setDeleteId(null)}
  onConfirm={() => {
    remove(deleteId!);
    setDeleteId(null);
  }}
/>
    </div>
  );
}

export default Gallery;