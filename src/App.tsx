import { useState } from 'react';
import Greeting from './components/Greeting';

function App() {
  const [hearts, setHearts] = useState(0);

  return (
    <main>
      <Greeting name="Azka" />
      <button onClick={() => setHearts(hearts + 1)}>
        Send love: {hearts}
      </button>
    </main>
  );
}

export default App;