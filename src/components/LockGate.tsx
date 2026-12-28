import { useState, type ComponentProps, type ReactNode } from 'react';
import { signOut } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';

function LockGate({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const key = `pin-${user!.uid}`;
  const [open, setOpen] = useState(() => !localStorage.getItem(key));
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  if (open) return children;

  const unlock: ComponentProps<'form'>['onSubmit'] = (e) => {
    e.preventDefault();
    if (pin === localStorage.getItem(key)) setOpen(true);
    else {
      setError('Wrong PIN');
      setPin('');
    }
  };

  const forgot = async () => {
    await signOut(auth);
    localStorage.removeItem(key);
  };

  return (
    <form onSubmit={unlock} className="mx-auto flex max-w-xs flex-col gap-3 p-8 text-center">
      <p className="text-5xl">🔐</p>
      <h1 className="font-script text-4xl text-rose">Diary locked</h1>
      <input className="rounded-full border border-blush bg-white px-4 py-2 text-center" aria-label="PIN" type="password" inputMode="numeric" maxLength={4} autoFocus value={pin} onChange={(e) => setPin(e.target.value)} />
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <button className="rounded-full bg-rose py-2 font-bold text-white">Unlock</button>
      <button type="button" onClick={forgot} className="text-sm underline">Forgot PIN? Log in again</button>
    </form>
  );
}

export default LockGate;