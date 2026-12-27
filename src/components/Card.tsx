import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
}

function Card({ children }: CardProps) {
  return (
    <div className="rounded-3xl border border-blush bg-white p-8 shadow-lg shadow-blush/40">
      {children}
    </div>
  );
}

export default Card;