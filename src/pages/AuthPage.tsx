import { useState, type ComponentProps } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, sendPasswordResetEmail } from 'firebase/auth';
import { Navigate } from 'react-router';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase';

const input = 'w-full rounded-full border border-blush px-4 py-2';

function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState('');
  const isSignup = mode === 'signup';
  const title = isSignup ? 'Sign up' : 'Log in';

  if (user && !busy) return <Navigate to="/dashboard" replace />;

  const reset = async () => {
  setError('');
  setInfo('');
  if (!email) return setError('Type your email first.');
  try {
    await sendPasswordResetEmail(auth, email);
    setInfo('If an account exists, a reset link has been sent. Please check your Spam folder too.');
  } catch {
    setError('Could not send the reset email.');
  }
};

  const handleSubmit: ComponentProps<'form'>['onSubmit'] = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (isSignup) {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(result.user, { displayName: name.trim() });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch {
      setError(
        isSignup
          ? 'Could not sign up. This email may already be in use.'
          : 'Could not log in. Check your email and password.',
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex justify-center p-6">
      <Card>
        <h1 className="font-script text-4xl text-rose">{title}</h1>
        <form onSubmit={handleSubmit} className="mt-4 w-64 space-y-3">
          {isSignup && (
            <input className={input} aria-label="Name" placeholder="Your name" required value={name} onChange={(e) => setName(e.target.value)} />
          )}
          <input className={input} aria-label="Email" placeholder="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className={input} aria-label="Password" placeholder="Password" type="password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <button disabled={busy} className="w-full rounded-full bg-rose py-2 font-bold text-white disabled:opacity-50">
            {busy ? 'Please wait…' : title}
          </button>
          {!isSignup && (
  <button type="button" onClick={reset} className="w-full text-sm text-rose underline">Forgot password?</button>
)}
{info && <p role="status" className="text-sm">{info}</p>}
        </form>
      </Card>
    </div>
  );
}

export default AuthPage;