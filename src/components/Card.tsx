import type { ReactNode } from 'react';
import { motion } from 'motion/react';

function Card({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      viewport={{ once: true }}
      className="rounded-3xl border border-blush bg-white p-5 shadow-lg shadow-blush/40 md:p-8"
    >
      {children}
    </motion.div>
  );
}

export default Card;