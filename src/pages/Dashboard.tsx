import { Link } from "react-router";
import Card from "../components/Card";
import Greeting from "../components/Greeting";
import { useAuth } from "../context/AuthContext";
import { useEntries } from "../hooks/useEntries";
import { moodIcons } from "../hooks/useMoods";
import { quotes } from '../data/quotes';
import Insights from '../components/Insights';
import OnThisDay from '../components/OnThisDay';

function Dashboard() {
  const quote = quotes[Math.floor(Date.now() / 86_400_000) % quotes.length];
  const { user } = useAuth();
  const { entries } = useEntries();

  return (
    <div className="space-y-6">
      <Greeting name={user?.displayName ?? "lovely"} />
      <Card>
        <h2 className="font-bold text-rose">Daily quote ✨</h2>
        <p className="mt-2 font-script text-2xl">{quote}</p>
      </Card>
      <Insights entries={entries} />
      <OnThisDay entries={entries} />
      <div className="flex flex-wrap gap-3">
        <Link to="/dashboard/diary" className="rounded-full bg-rose px-5 py-2 font-bold text-white">
          Write an entry
        </Link>
        <Link to="/dashboard/calendar" className="rounded-full bg-white px-5 py-2 font-bold text-rose">
          Open calendar
        </Link>
      </div>
      <Card>
        <h2 className="font-bold text-rose">Recent entries</h2>
        {entries.length === 0 ? (
          <p className="mt-2">No entries yet. Your first story is waiting 🌸</p>
        ) : (
          <ul className="mt-2 space-y-1">
            {entries.slice(0, 3).map((e) => (
              <li key={e.id}>
                {moodIcons[e.mood ?? ""]} {e.date}: {e.title}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

export default Dashboard;