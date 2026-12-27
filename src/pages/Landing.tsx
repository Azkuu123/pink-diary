import { motion } from 'motion/react';
import { Link } from 'react-router';

const decorations = [
  { icon: '🦋', position: 'left-[10%] top-10' },
  { icon: '✨', position: 'right-[15%] top-24' },
  { icon: '🌸', position: 'left-[18%] bottom-16' },
  { icon: '🎀', position: 'right-[10%] bottom-24' },
];

function Landing() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      {decorations.map((item, index) => (
        <motion.span
          key={item.icon}
          aria-hidden="true"
          className={`absolute text-4xl ${item.position}`}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3 + index, repeat: Infinity }}
        >
          {item.icon}
        </motion.span>
      ))}

      <h1 className="max-w-3xl font-script text-5xl text-rose md:text-7xl">
        Your Little Space, Your Little Stories ♡
      </h1>
      <p className="mt-6 max-w-md text-lg">
        A private journal for your thoughts, moods and memories.
      </p>
      <Link
        to="/signup"
        className="mt-8 rounded-full bg-rose px-8 py-3 font-bold text-white shadow-lg transition hover:scale-105"
      >
        Get Started
      </Link>
    </section>
  );
}

export default Landing;