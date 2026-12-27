import { useEffect, useState } from 'react';
import { collection, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';

export const moodIcons: Record<string, string> = {
  Happy: '😊',
  Sad: '😢',
  Excited: '🤩',
  Calm: '😌',
  Anxious: '😟',
  Grateful: '🥰',
  Tired: '😴',
};

export function useMoods() {
  const { user } = useAuth();
  const uid = user!.uid;
  const [moods, setMoods] = useState<Record<string, string>>({});
  const [error, setError] = useState('');

  useEffect(
    () =>
      onSnapshot(
        collection(db, 'users', uid, 'moods'),
        (snapshot) =>
          setMoods(Object.fromEntries(snapshot.docs.map((d) => [d.id, d.data().mood as string]))),
        () => setError('Could not load your moods.'),
      ),
    [uid],
  );

  const saveMood = async (date: string, mood: string) => {
    setError('');
    try {
      await setDoc(doc(db, 'users', uid, 'moods', date), { mood });
    } catch {
      setError('Could not save your mood.');
    }
  };

  return { moods, saveMood, error };
}