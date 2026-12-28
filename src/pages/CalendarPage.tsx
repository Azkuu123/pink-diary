import { useState } from 'react';
import Card from '../components/Card';
import { useEntries } from '../hooks/useEntries';
import { moodIcons } from '../hooks/useMoods';

const toKey = (d: Date) => d.toLocaleDateString('en-CA');

function CalendarPage() {
  const today = toKey(new Date());
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selected, setSelected] = useState(today);
  const { entries, error: entryError } = useEntries();

  const year = month.getFullYear();
  const index = month.getMonth();
  const blanks = month.getDay();
  const days = new Date(year, index + 1, 0).getDate();
  const dayEntries = entries.filter((e) => e.date === selected);

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between font-bold text-rose">
          <button aria-label="Previous month" onClick={() => setMonth(new Date(year, index - 1, 1))}>←</button>
          <h1 className="font-script text-3xl">
            {month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h1>
          <button aria-label="Next month" onClick={() => setMonth(new Date(year, index + 1, 1))}>→</button>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1 text-center">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <span key={d} className="text-xs font-bold">{d}</span>
          ))}
          {Array.from({ length: blanks }, (_, i) => (
            <span key={`blank-${i}`} />
          ))}
          {Array.from({ length: days }, (_, i) => {
            const key = toKey(new Date(year, index, i + 1));
            return (
              <button
                key={key}
                onClick={() => setSelected(key)}
                className={`min-h-14 rounded-xl ${selected === key ? 'bg-blush' : 'bg-cream'} ${key === today ? 'ring-2 ring-rose' : ''}`}
              >
                {i + 1}
                <span className="block text-sm">
  {entries.filter((e) => e.date === key).slice(0, 3).map((e) => (
    <span key={e.id}>{moodIcons[e.mood ?? ''] ?? '📝'}</span>
  ))}
</span>
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <h2 className="font-bold text-rose">{selected}</h2>
        
        {entryError && <p role="alert" className="text-red-600">{entryError}</p>}
        {dayEntries.length === 0 && <p className="mt-4">No entries on this date.</p>}
        {dayEntries.map((e) => (
          <div key={e.id} className="mt-4">
            <h3 className="font-bold">{moodIcons[e.mood ?? '']} {e.title}</h3>
            <p className="whitespace-pre-wrap break-words">{e.text}</p>
          </div>
        ))}
      </Card>
    </div>
  );
}

export default CalendarPage;