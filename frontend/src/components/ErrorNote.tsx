export function ErrorNote({ message }: { message: string }) {
  return (
    <div className="border-2 border-vermilion bg-vermilion/10 px-4 py-3 text-sm text-vermilion" role="alert">
      {message}
    </div>
  );
}
