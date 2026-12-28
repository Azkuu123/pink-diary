import { useState, type ComponentProps } from 'react';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';

function LockSettings() {
  const { user } = useAuth();
  const key = `pin-${user!.uid}`;
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState(() => (localStorage.getItem(key) ? 'Lock is on' : 'Lock is off'));

  const save: ComponentProps<'form'>['onSubmit'] = (e) => {
    e.preventDefault();
    localStorage.setItem(key, pin);
    setPin('');
    setStatus('Lock is on');
  };

  const isOn = status === 'Lock is on';

return (
  <Card>
    <h1 className="font-script text-4xl text-rose">Diary Lock 🔐</h1>
    <p className="mt-2">Protect your diary with a secret 4-digit PIN.</p>
    <ol className="mt-3 list-decimal pl-5 text-sm">
      <li>Create a PIN and save it.</li>
      <li>Press "Lock now" before you leave your device.</li>
      <li>Enter your PIN to open your diary again.</li>
    </ol>
    <p className="mt-4 font-bold text-rose">{isOn ? '🔒 Lock is ON' : '🔓 Lock is OFF'}</p>
    <form onSubmit={save} className="mt-2 flex flex-wrap gap-2">
      <input className="rounded-full border border-blush px-4 py-2" aria-label="New PIN" placeholder={isOn ? 'Change PIN' : 'New 4-digit PIN'} type="password" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} required value={pin} onChange={(e) => setPin(e.target.value)} />
      <button className="rounded-full bg-rose px-5 py-2 font-bold text-white">Save PIN</button>
    </form>
    {isOn && (
      <div className="mt-4 flex gap-4 font-bold text-rose">
        <button onClick={() => window.location.reload()}>Lock now</button>
        <button onClick={() => { localStorage.removeItem(key); setStatus('Lock is off'); }}>Turn off</button>
      </div>
    )}
  </Card>
);
}

export default LockSettings;