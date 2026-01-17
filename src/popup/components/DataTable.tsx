export default function DataTable({ items, onDelete }: any) {
  if (!items?.length) return <p className="text-xs text-gray-500">No data</p>;

  return (
    <div className="w-full overflow-auto">
      <table className="text-xs w-full border-collapse">
        <thead className="bg-gray-100 sticky top-0">
          <tr>
            {Object.keys(items[0]).map(k => (
              <th key={k} className="border border-gray-300 px-2 py-1 text-left font-semibold">{k}</th>
            ))}
            <th className="border border-gray-300 px-2 py-1" />
          </tr>
        </thead>
        <tbody>
          {items.map((row: any) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {Object.values(row).map((v: any, i) => (
                <td key={i} className="border border-gray-300 px-2 py-1 max-w-[150px]">
                  <div className="truncate" title={Array.isArray(v) ? v.join(', ') : String(v)}>
                    {Array.isArray(v) ? v.join(', ') : String(v)}
                  </div>
                </td>
              ))}
              <td className="border border-gray-300 px-2 py-1">
                <button
                  onClick={() => onDelete(row.id)}
                  className="text-red-600 hover:text-red-800 font-bold"
                  title="Delete"
                >
                  ✕
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}