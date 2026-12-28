import { motion } from 'motion/react';
import type { Entry } from '../hooks/useEntries';
import { moodIcons } from '../hooks/useMoods';
import Card from './Card';

function Insights({ entries }: { entries: Entry[] }) {
  const dates = new Set(entries.map((e) => e.date));
  const day = new Date();
  const month = day.toLocaleDateString('en-CA').slice(0, 7);
  if (!dates.has(day.toLocaleDateString('en-CA'))) day.setDate(day.getDate() - 1);

  let streak = 0;
  while (dates.has(day.toLocaleDateString('en-CA'))) {
    streak++;
    day.setDate(day.getDate() - 1);
  }

  const thisMonth = entries.filter((e) => e.date.startsWith(month) && e.mood);

  return (
    <Card>
      <h2 className="font-bold text-rose">Writing streak 🔥 {streak} {streak === 1 ? 'day' : 'days'}</h2>
      <h2 className="mt-4 font-bold text-rose">Moods this month</h2>
      {thisMonth.length === 0 && <p>Add an entry with a mood to see your chart.</p>}
      {thisMonth.length > 0 &&
        Object.entries(moodIcons).map(([mood, icon]) => {
          const count = thisMonth.filter((e) => e.mood === mood).length;
          return (
            <div key={mood} className="mt-2 flex items-center gap-2 text-sm">
              <span className="w-24">{icon} {mood}</span>
              <div className="h-3 flex-1 rounded-full bg-baby">
                <motion.div
                  className="h-3 rounded-full bg-rose"
                  initial={{ width: 0 }}
                  animate={{ width: `${(count / thisMonth.length) * 100}%` }}
                />
              </div>
              <span className="w-6 text-right">{count}</span>
            </div>
          );
        })}
    </Card>
  );
}

export default Insights;