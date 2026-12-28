import { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

function BookCover() {
  const { user } = useAuth();
  const [opened, setOpened] = useState(() => sessionStorage.getItem('cover') === 'open');

  const open = () => {
    sessionStorage.setItem('cover', 'open');
    setOpened(true);
  };

  return createPortal(
    <AnimatePresence>
      {!opened && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-baby p-4" exit={{ opacity: 0 }} transition={{ delay: 0.7 }}>
          <motion.button
            onClick={open}
            style={{ originX: 0, transformPerspective: 1200 }}
            exit={{ rotateY: -110 }}
            transition={{ duration: 0.9 }}
            whileHover={{ scale: 1.03 }}
            className="h-96 w-72 rounded-l-md rounded-r-3xl border-l-12 border-plum/40 bg-rose text-white shadow-2xl"
          >
            <span className="block text-6xl">{localStorage.getItem(`cover-icon-${user!.uid}`) ?? '🎀'}</span>
            <span className="mt-4 block font-script text-5xl">{localStorage.getItem(`cover-name-${user!.uid}`) ?? 'My Diary'}</span>
            <span className="mt-6 block text-sm">Tap to open ♡</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default BookCover;