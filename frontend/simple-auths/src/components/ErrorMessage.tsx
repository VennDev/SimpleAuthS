export default function ErrorMessage({ error }: { error: string | null }) {
  return (
    <>{error && <div className="mb-4 text-red-500 text-sm">{error}</div>}</>
  );
}
