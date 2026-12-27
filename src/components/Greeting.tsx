interface GreetingProps {
  name: string;
}

function Greeting({ name }: GreetingProps) {
  return <h1>Welcome to Pink Diary, {name} ♡</h1>;
}

export default Greeting;