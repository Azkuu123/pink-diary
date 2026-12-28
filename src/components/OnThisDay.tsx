import type { Entry } from '../hooks/useEntries';
import Card from './Card';

function OnThisDay({ entries }: { entries: Entry[] }) {
  const today = new Date().toLocaleDateString('en-CA');
  const memories = entries.filter((e) => e.date.slice(8) === today.slice(8) && e.date.slice(0, 7) < today.slice(0, 7));

  return (
    <Card>
      <h2 className="font-bold text-rose">On This Day 🕰️</h2>
      {memories.length === 0 && <p className="mt-2 text-sm">Entries from this date in past months and years will appear here.</p>}
      {memories.slice(0, 3).map((e) => (
        <div key={e.id} className="mt-3">
          <p className="text-sm">{e.date}</p>
          <p className="font-script text-2xl">{e.title}</p>
        </div>
      ))}
    </Card>
  );
}

export default OnThisDay;