import Card from '../components/Card';

interface ComingSoonProps {
  title: string;
}

function ComingSoon({ title }: ComingSoonProps) {
  return (
    <div className="flex justify-center p-6">
      <Card>
        <h1 className="font-script text-4xl text-rose">{title}</h1>
        <p className="mt-2">This page is coming soon.</p>
      </Card>
    </div>
  );
}

export default ComingSoon;