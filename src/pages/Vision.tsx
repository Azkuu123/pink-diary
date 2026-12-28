import { useState, type ComponentProps } from 'react';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useUserCollection } from '../hooks/useUserCollection';

function Vision() {
  const { items, error, uid } = useUserCollection<{ url: string; title: string; done: boolean }>('vision');
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const save = async (action: () => Promise<unknown>) => {
    setStatus('');
    try {
      await action();
    } catch {
      setStatus('Could not save your change.');
    }
  };

  const handleSubmit: ComponentProps<'form'>['onSubmit'] = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!file || file.size > 5 * 1024 * 1024 || !title.trim()) {
      setStatus('Add a dream and an image under 5 MB.');
      return;
    }
    setBusy(true);
    await save(async () => {
      const body = new FormData();
      body.append('file', file);
      body.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
      const res = await fetch(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`, { method: 'POST', body });
      if (!res.ok) throw new Error('Upload failed');
      const { secure_url } = await res.json();
      await addDoc(collection(db, 'users', uid, 'vision'), { url: secure_url, title: title.trim(), done: false });
      form.reset();
      setFile(null);
      setTitle('');
      setStatus('Added to your vision board 🌟');
    });
    setBusy(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="font-script text-4xl text-rose">Vision Board 🌟</h1>
      <p>Add pictures of your dreams, and mark them when they come true.</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input type="file" accept="image/*" aria-label="Dream picture" required onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="w-full rounded-full border border-blush bg-white px-4 py-2" />
        <input aria-label="Dream" placeholder="My dream is…" maxLength={80} required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-full border border-blush bg-white px-4 py-2" />
        <button disabled={busy} className="rounded-full bg-rose px-5 py-2 font-bold text-white disabled:opacity-50">{busy ? 'Adding…' : 'Add dream'}</button>
      </form>
      {(status || error) && <p role="status" className="font-bold text-rose">{status || error}</p>}
      <div className="grid gap-5 sm:grid-cols-2">
        {items.map((v) => (
          <figure key={v.id} className="rounded-3xl bg-white p-3 shadow-lg transition hover:-translate-y-1">
            <img src={v.url} alt={v.title} className="h-48 w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 break-words font-script text-2xl">{v.title}</figcaption>
            <div className="mt-2 flex gap-4 text-sm font-bold text-rose">
              <button onClick={() => save(() => updateDoc(doc(db, 'users', uid, 'vision', v.id), { done: !v.done }))}>{v.done ? '✨ Came true!' : '○ Mark as achieved'}</button>
              <button onClick={() => save(() => deleteDoc(doc(db, 'users', uid, 'vision', v.id)))}>Remove</button>
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default Vision;