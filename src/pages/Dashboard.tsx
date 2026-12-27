import { Link } from "react-router";
import Card from "../components/Card";
import Greeting from "../components/Greeting";
import { useAuth } from "../context/AuthContext";
import { useEntries } from "../hooks/useEntries";
import MoodPicker from '../components/MoodPicker';
import { useMoods } from '../hooks/useMoods';

const quotes = [
  "Be gentle with yourself today.",
  "Small steps still move you forward.",
  "Your story is worth writing down.",
  "You are allowed to bloom slowly.",
];

function Dashboard() {
  const quote = quotes[new Date().getDate() % quotes.length];
  const { user } = useAuth();
  const { entries } = useEntries();

  return (
    <div className="space-y-6">
      <Greeting name={user?.displayName ?? "lovely"} />
      <Card>
        <h2 className="font-bold text-rose">Daily quote ✨</h2>
        <p className="mt-2 font-script text-2xl">{quote}</p>
      </Card>
      <div className="flex flex-wrap gap-3">
        <Link
          to="/dashboard/diary"
          className="rounded-full bg-rose px-5 py-2 font-bold text-white"
        >
          Write an entry
        </Link>
        <Link
          to="/dashboard/calendar"
          className="rounded-full bg-white px-5 py-2 font-bold text-rose"
        >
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
                {e.date}: {e.title}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

export default Dashboard;
