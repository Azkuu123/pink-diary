import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';

export function useUserCollection<T>(name: string) {
  const { user } = useAuth();
  const uid = user!.uid;
  const [items, setItems] = useState<(T & { id: string })[]>([]);
  const [error, setError] = useState('');

  useEffect(
    () =>
      onSnapshot(
        collection(db, 'users', uid, name),
        (s) => setItems(s.docs.map((d) => ({ ...(d.data() as T), id: d.id }))),
        () => setError('Could not load data.'),
      ),
    [uid, name],
  );

  return { items, error, uid };
}