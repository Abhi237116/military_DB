import { useState, useEffect } from 'react';
import { fetchData } from '../api';
import TableView from '../components/TableView';
import AddDataForm from '../components/AddDataForm';
import '../styles/Pages.css';

export default function Equipment() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ e_name: '', e_type: '', unit_id: '' });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [showForm, setShowForm] = useState(false);

  const loadData = async () => {
    try {
      const res = await fetchData('equipment');
      setData(res);
      setFiltered(res);
    } catch (err) {
      console.error('Failed to fetch equipment:', err);
    }
  };

  useEffect(() => { loadData(); }, []);
  useEffect(() => { const t = setTimeout(() => setDebouncedFilters(filters), 400); return () => clearTimeout(t); }, [filters]);
  useEffect(() => {
    const temp = data.filter((e) =>
      (!debouncedFilters.e_name || e.e_name?.toLowerCase().includes(debouncedFilters.e_name.toLowerCase())) &&
      (!debouncedFilters.e_type || e.e_type?.toLowerCase().includes(debouncedFilters.e_type.toLowerCase())) &&
      (!debouncedFilters.unit_id || String(e.unit_id).includes(debouncedFilters.unit_id))
    );
    setFiltered(temp);
  }, [debouncedFilters, data]);

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const fields = [
    { name: 'e_name', label: 'Equipment Name' },
    { name: 'e_type', label: 'Equipment Type' },
    { name: 'unit_id', label: 'Unit ID' },
  ];

  return (
    <div className="page-container container">
      <div className="page-header">
        <h2>⚙️ Equipment</h2>
        <div className="filters">
          <input name="e_name" placeholder="Search by Name" value={filters.e_name} onChange={handleChange} />
          <input name="e_type" placeholder="Search by Type" value={filters.e_type} onChange={handleChange} />
          <input name="unit_id" placeholder="Search by Unit ID" value={filters.unit_id} onChange={handleChange} />
          <button className="add-btn" onClick={() => setShowForm(true)}>➕ Add Equipment</button>
        </div>
      </div>

      {filtered.length ? <TableView data={filtered} /> : <p className="no-data">No equipment found.</p>}

      {showForm && (
        <AddDataForm endpoint="equipment" fields={fields} onClose={() => setShowForm(false)} onAdd={loadData} />
      )}
    </div>
  );
}
