import { motion } from 'motion/react';

const petals = [
  { icon: '🌸', left: '4%', delay: 0 },
  { icon: '✨', left: '92%', delay: 6 },
  { icon: '🌸', left: '96%', delay: 12 },
];

function FloatingDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {petals.map((p) => (
        <motion.span
          key={p.left}
          className="absolute top-0 text-xl opacity-40"
          style={{ left: p.left }}
          initial={{ y: '-10vh' }}
          animate={{ y: '110vh', rotate: 360 }}
          transition={{ duration: 18, delay: p.delay, repeat: Infinity, ease: 'linear' }}
        >
          {p.icon}
        </motion.span>
      ))}
    </div>
  );
}

export default FloatingDecor;