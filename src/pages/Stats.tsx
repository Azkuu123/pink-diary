import { useState } from 'react';
import { createPortal } from 'react-dom';
import Card from '../components/Card';
import { useEntries } from '../hooks/useEntries';
import { moodIcons } from '../hooks/useMoods';

function Stats() {
  const { entries } = useEntries();
  const [month, setMonth] = useState('');

  const words = entries.reduce((sum, e) => sum + e.text.split(/\s+/).filter(Boolean).length, 0);

  const dates = [...new Set(entries.map((e) => e.date))].sort();
  let longest = 0;
  let run = 0;
  dates.forEach((d, i) => {
    run = i > 0 && Date.parse(d) - Date.parse(dates[i - 1]) === 86_400_000 ? run + 1 : 1;
    longest = Math.max(longest, run);
  });

  const count = (mood: string) => entries.filter((e) => e.mood === mood).length;
  const top = Object.keys(moodIcons).sort((a, b) => count(b) - count(a))[0];

  const stats = [
    ['Total entries', entries.length],
    ['Words written', words],
    ['Words per entry', entries.length ? Math.round(words / entries.length) : 0],
    ['Longest streak (days)', longest],
    ['Top mood', count(top) ? `${moodIcons[top]} ${top}` : 'None yet'],
  ];

  const chosen = entries.filter((e) => e.date.startsWith(month)).reverse();

  return (
    <div className="space-y-6">
      <h1 className="font-script text-4xl text-rose">My Writing Stats 📊</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {stats.map(([label, value]) => (
          <Card key={label}>
            <p className="text-sm">{label}</p>
            <p className="text-3xl font-bold text-rose">{value}</p>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="font-bold text-rose">Download my diary</h2>
        <p className="text-sm">Choose a month, or leave it empty for all entries.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <input type="month" aria-label="Month" value={month} onChange={(e) => setMonth(e.target.value)} className="rounded-full border border-blush px-4 py-2" />
          <button disabled={chosen.length === 0} onClick={() => window.print()} className="rounded-full bg-rose px-5 py-2 font-bold text-white disabled:opacity-50">
            Save as PDF
          </button>
        </div>
      </Card>

      {createPortal(
        <div id="print-diary" className="hidden p-6 text-black print:block">
          <h1 className="font-script text-4xl">My Pink Diary</h1>
          {chosen.map((e) => (
            <article key={e.id} className="mt-6">
              <h2 className="font-bold">{e.date} · {e.title} {moodIcons[e.mood ?? '']}</h2>
              <p className="whitespace-pre-wrap break-words">{e.text}</p>
            </article>
          ))}
        </div>,
        document.body,
      )}
    </div>
  );
}

export default Stats;