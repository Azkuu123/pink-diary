import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Route, Routes, useLocation } from "react-router";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import Diary from "./pages/Diary";
import CalendarPage from "./pages/CalendarPage";
import Gallery from "./pages/Gallery";
import Quotes from "./pages/Quotes";
import Todos from "./pages/Todos";
import Gratitude from "./pages/Gratitude";
import LockGate from "./components/LockGate";
import Capsule from "./pages/Capsule";
import LockSettings from "./pages/LockSettings";
import ClickSparkles from "./components/ClickSparkles";
import Garden from "./pages/Garden";
import Stats from "./pages/Stats";
import CoverSettings from "./components/CoverSettings";
import Calm from "./pages/Calm";
import Countdown from "./pages/Countdown";
import Doodle from "./pages/Doodle";
import Habits from './pages/Habits';
import Vision from './pages/Vision';

function App() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="isolate min-h-screen overflow-hidden bg-linear-to-br from-baby to-cream">
        <ClickSparkles />
        {!location.pathname.startsWith("/dashboard") && <Navbar />}
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname.split("/")[1]}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location}>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<AuthPage mode="login" />} />
              <Route path="/signup" element={<AuthPage mode="signup" />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <LockGate>
                      <DashboardLayout />
                    </LockGate>
                  </ProtectedRoute>
                }
              >
                <Route index element={<Dashboard />} />
                <Route path="diary" element={<Diary />} />
                <Route path="calendar" element={<CalendarPage />} />
                <Route path="gallery" element={<Gallery />} />
                <Route path="quotes" element={<Quotes />} />
                <Route path="todos" element={<Todos />} />
                <Route path="gratitude" element={<Gratitude />} />
                <Route path="capsule" element={<Capsule />} />
                <Route path="habits" element={<Habits />} />
                <Route path="vision" element={<Vision />} />
                <Route
                  path="lock"
                  element={
                    <div className="space-y-6">
                      <LockSettings />
                      <CoverSettings />
                    </div>
                  }
                />
                <Route path="calm" element={<Calm />} />
                <Route path="garden" element={<Garden />} />
                <Route path="stats" element={<Stats />} />
                <Route path="doodle" element={<Doodle />} />
                <Route path="countdown" element={<Countdown />} />
              </Route>
            </Routes>
          </motion.main>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
