import { Heart } from 'lucide-react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user } = useAuth();
  return (
    <nav className="flex items-center justify-between px-3 md:px-6 py-4">
      <Link to="/" className="flex items-center gap-2 font-script text-2xl md:text-3xl text-rose">
        <Heart aria-hidden="true" /> Pink Diary
      </Link>
      <div className="flex items-center gap-4 font-bold">
  {user ? (
    <Link to="/dashboard" className="rounded-full bg-rose px-4 py-2 text-white">Open my diary</Link>
  ) : (
    <>
      <Link to="/login" className="hover:text-rose">Log in</Link>
      <Link to="/signup" className="rounded-full bg-rose px-4 py-2 text-white">Sign up</Link>
    </>
  )}
</div>
    </nav>
  );
}

export default Navbar;