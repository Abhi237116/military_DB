export default function TableView({ data }) {
  if (!data || data.length === 0) return <p className="text-gray-600">No data found.</p>;

  const columns = Object.keys(data[0]);
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 rounded-md mt-4">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col) => (
              <th key={col} className="border px-4 py-2 text-left capitalize">{col.replace(/_/g, ' ')}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50">
              {columns.map((col) => (
                <td key={col} className="border px-4 py-2">{row[col]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
