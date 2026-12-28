import { useEffect, useState } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';

export interface Entry {
  tags?: string[];
  favorite?: boolean;
  mood?: string;
  id: string;
  title: string;
  text: string;
  date: string;
}

export function useEntries() {
  const { user } = useAuth();
  const uid = user!.uid;
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'users', uid, 'entries'), orderBy('date', 'desc'));
    return onSnapshot(
      q,
      (snapshot) => {
        setEntries(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Entry));
        setLoading(false);
      },
      () => {
        setError('Could not load your entries.');
        setLoading(false);
      },
    );
  }, [uid]);

  return { entries, loading, error, uid };
}