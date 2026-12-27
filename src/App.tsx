import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router';
import Navbar from './components/Navbar';
import ComingSoon from './pages/ComingSoon';
import Landing from './pages/Landing';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import AuthPage from './pages/AuthPage';
import Diary from './pages/Diary';
import CalendarPage from './pages/CalendarPage';
import Gallery from './pages/Gallery';
import Quotes from './pages/Quotes';

function App() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-hidden bg-linear-to-br from-baby to-cream">
        {!location.pathname.startsWith('/dashboard') && <Navbar />}
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname.split('/')[1]}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<AuthPage mode="login" />} />
              <Route path="/signup" element={<AuthPage mode="signup" />} />
              <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
  <Route index element={<Dashboard />} />
  <Route path="diary" element={<Diary />} />
  <Route path="calendar" element={<CalendarPage />} />
  <Route path="gallery" element={<Gallery />} />
  <Route path="quotes" element={<Quotes />} />
</Route>
            </Routes>
          </motion.main>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;