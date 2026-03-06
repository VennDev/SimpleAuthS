export default function SuccessMessage({ text }: { text: string | null }) {
  return (
    <>{text && <div className="mb-4 text-green-500 text-sm">{text}</div>}</>
  );
}
