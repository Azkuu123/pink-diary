const items = [
  ['🦋', 'right-6 top-10'],
  ['✨', 'left-4 bottom-24'],
  ['🎀', 'right-10 bottom-8'],
];

function FloatingDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0">
      {items.map(([icon, position]) => (
        <span key={icon} className={`absolute text-3xl opacity-60 animate-float motion-reduce:animate-none ${position}`}>
          {icon}
        </span>
      ))}
    </div>
  );
}

export default FloatingDecor;