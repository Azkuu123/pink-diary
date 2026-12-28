import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

function ClickSparkles() {
  const [spark, setSpark] = useState<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const add = (e: PointerEvent) => setSpark({ id: e.timeStamp, x: e.clientX, y: e.clientY });
    window.addEventListener('pointerdown', add);
    return () => window.removeEventListener('pointerdown', add);
  }, []);

  if (!spark) return null;

  return (
    <motion.span
      key={spark.id}
      aria-hidden="true"
      className="pointer-events-none fixed z-40 text-sm"
      style={{ left: spark.x - 6, top: spark.y - 12 }}
      initial={{ opacity: 0.9, y: 0, scale: 0.6 }}
      animate={{ opacity: 0, y: -18, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      ✨
    </motion.span>
  );
}

export default ClickSparkles;