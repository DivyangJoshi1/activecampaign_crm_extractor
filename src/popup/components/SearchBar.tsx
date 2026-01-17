export default function SearchBar({ value, onChange }: any) {
  return (
    <input
      className="border px-2 py-1 w-full mb-2 text-sm"
      placeholder="Search..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  );
}
