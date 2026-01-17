const tabs = ["contacts", "deals", "tasks"];

export default function Tabs({ active, onChange }: any) {
  return (
    <div className="flex gap-2 mb-2">
      {tabs.map(t => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={`px-2 py-1 text-xs rounded ${
            active === t ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          {t.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
