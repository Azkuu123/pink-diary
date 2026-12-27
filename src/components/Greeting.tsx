interface GreetingProps {
  name: string;
  mood: string;
}

function Greeting({ name, mood }: GreetingProps) {
  return (
    <>
      <h1 className="font-script text-4xl text-rose">Welcome, {name} ♡</h1>
      <p className="mt-2">Today's mood: {mood}</p>
    </>
  );
}

export default Greeting;