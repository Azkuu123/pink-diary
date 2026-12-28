import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from './Card';

const icons = ['🎀', '🌸', '🦋', '💗', '👑', '⭐'];

function CoverSettings() {
  const { user } = useAuth();
  const [name, setName] = useState(() => localStorage.getItem(`cover-name-${user!.uid}`) ?? 'My Diary');
  const [icon, setIcon] = useState(() => localStorage.getItem(`cover-icon-${user!.uid}`) ?? '🎀');

  const preview = () => {
    localStorage.setItem(`cover-name-${user!.uid}`, name.trim() || 'My Diary');
    localStorage.setItem(`cover-icon-${user!.uid}`, icon);
    sessionStorage.removeItem('cover');
    window.location.reload();
  };

  return (
    <Card>
      <h2 className="font-script text-3xl text-rose">Design my cover 🎨</h2>
      <input aria-label="Diary name" maxLength={20} value={name} onChange={(e) => setName(e.target.value)} className="mt-3 w-full rounded-full border border-blush px-4 py-2" />
      <div className="mt-3 flex flex-wrap gap-2">
        {icons.map((i) => (
          <button key={i} onClick={() => setIcon(i)} aria-pressed={icon === i} className={`rounded-full px-3 py-2 text-2xl ${icon === i ? 'bg-rose' : 'bg-baby'}`}>{i}</button>
        ))}
      </div>
      <button onClick={preview} className="mt-4 rounded-full bg-rose px-5 py-2 font-bold text-white">Save and see cover</button>
    </Card>
  );
}

export default CoverSettings;