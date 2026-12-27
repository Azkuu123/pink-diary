import { useState } from 'react';
import Card from './components/Card';
import Greeting from './components/Greeting';

function App() {
  const [hearts, setHearts] = useState(0);
  const button =
    'rounded-full px-5 py-2 font-bold transition hover:scale-105';

  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-baby to-cream p-4">
      <Card>
        <Greeting name="Azka" mood="Happy 🌸" />
        <div className="mt-6 flex gap-3">
          <button className={`${button} bg-rose text-white`} onClick={() => setHearts(hearts + 1)}>
            Send love: {hearts}
          </button>
          <button className={`${button} bg-baby text-rose`} onClick={() => setHearts(0)}>
            Reset
          </button>
        </div>
      </Card>
    </main>
  );
}

export default App;