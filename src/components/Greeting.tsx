import { useEffect, useState } from 'react';

interface GreetingProps {
  name: string;
}

function Greeting({ name }: GreetingProps) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hour = now.getHours();
const hello = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <header>
      <h1 className="font-script text-4xl text-rose">{hello}, {name} ♡</h1>
      <p className="mt-2">
        {now.toLocaleDateString('en-US', { dateStyle: 'full' })} · {now.toLocaleTimeString('en-US')}
      </p>
    </header>
  );
}

export default Greeting;