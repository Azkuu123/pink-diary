import {
  BookHeart,
  CalendarDays,
  Images,
  LayoutDashboard,
  Quote,
  ListChecks,
  Gift,
  Mail,
  Lock,
  Flower2,
  ChartColumn,
  Wind,
  Brush, 
  Hourglass,
  Sprout,
  Star,
} from "lucide-react";
import { NavLink, Outlet } from "react-router";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import FloatingDecor from "../components/FloatingDecor";
import ThemePicker from "./ThemePicker";
import BookCover from './BookCover';
import Sounds from './Sounds';

const links = [
  { to: "/dashboard", label: "Home", Icon: LayoutDashboard },
  { to: "/dashboard/diary", label: "Diary", Icon: BookHeart },
  { to: "/dashboard/calendar", label: "Calendar", Icon: CalendarDays },
  { to: "/dashboard/gallery", label: "Gallery", Icon: Images },
  { to: "/dashboard/quotes", label: "Quotes", Icon: Quote },
  { to: "/dashboard/todos", label: "To-Do", Icon: ListChecks },
  { to: "/dashboard/gratitude", label: "Gratitude", Icon: Gift },
  { to: "/dashboard/capsule", label: "Capsule", Icon: Mail },
  { to: "/dashboard/lock", label: "Settings", Icon: Lock },
  { to: '/dashboard/garden', label: 'Garden', Icon: Flower2 },
  { to: '/dashboard/stats', label: 'Stats', Icon: ChartColumn },
  { to: '/dashboard/calm', label: 'Calm', Icon: Wind },
  { to: '/dashboard/doodle', label: 'Doodle', Icon: Brush },
  { to: '/dashboard/countdown', label: 'Countdown', Icon: Hourglass },
  { to: '/dashboard/habits', label: 'Habits', Icon: Sprout },
  { to: '/dashboard/vision', label: 'Vision', Icon: Star },
];

function DashboardLayout() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:flex-row">
      <aside className="flex gap-2 overflow-x-auto rounded-3xl bg-white p-3 shadow-lg shadow-blush/40 md:w-52 md:flex-col md:self-start">
        {links.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-full px-4 py-2 font-bold transition hover:translate-x-1 ${
                isActive ? "bg-rose text-white" : "hover:bg-baby"
              }`
            }
          >
            <Icon size={18} aria-hidden="true" /> {label}
          </NavLink>
        ))}
        <Sounds />
        <ThemePicker />
        <button
          onClick={() => signOut(auth)}
          className="rounded-full px-4 py-2 text-left font-bold text-rose hover:bg-baby"
        >
          Log out
        </button>
      </aside>
      <FloatingDecor />
      <BookCover />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;
