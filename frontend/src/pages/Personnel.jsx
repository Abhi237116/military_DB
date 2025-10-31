import { useState, useEffect } from 'react';
import { fetchData } from '../api';
import TableView from '../components/TableView';
import AddDataForm from '../components/AddDataForm';
import '../styles/Pages.css';

export default function Personnel() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ F_name: '', M_name: '', L_name: '', P_rank: '', Age: '', Gender: '', unit_id: '' });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [showForm, setShowForm] = useState(false);

  const loadData = async () => {
    try {
      const res = await fetchData('personnel');
      setData(res);
      setFiltered(res);
    } catch (err) {
      console.error('Failed to fetch personnel:', err);
    }
  };

  useEffect(() => { loadData(); }, []);
  useEffect(() => { const t = setTimeout(() => setDebouncedFilters(filters), 400); return () => clearTimeout(t); }, [filters]);
  useEffect(() => {
    const temp = data.filter((p) =>
      (!debouncedFilters.F_name || p.F_name?.toLowerCase().includes(debouncedFilters.F_name.toLowerCase())) &&
      (!debouncedFilters.M_name || p.M_name?.toLowerCase().includes(debouncedFilters.M_name.toLowerCase())) &&
      (!debouncedFilters.L_name || p.L_name?.toLowerCase().includes(debouncedFilters.L_name.toLowerCase())) &&
      (!debouncedFilters.P_rank || p.P_rank?.toLowerCase().includes(debouncedFilters.P_rank.toLowerCase())) &&
      (!debouncedFilters.Age || String(p.Age).includes(debouncedFilters.Age)) &&
      (!debouncedFilters.Gender || p.Gender?.toLowerCase().includes(debouncedFilters.Gender.toLowerCase())) &&
      (!debouncedFilters.unit_id || String(p.unit_id).includes(debouncedFilters.unit_id))
    );
    setFiltered(temp);
  }, [debouncedFilters, data]);

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const fields = [
    { name: 'F_name', label: 'First Name' },
    { name: 'M_name', label: 'Middle Name' },
    { name: 'L_name', label: 'Last Name' },
    { name: 'P_rank', label: 'Rank' },
    { name: 'Age', label: 'Age' },
    { name: 'Gender', label: 'Gender' },
    { name: 'unit_id', label: 'Unit ID' },
  ];

  return (
    <div className="page-container container">
      <div className="page-header">
        <h2>🪖 Personnel</h2>
        <div className="filters">
          <input name="F_name" placeholder="Search by First Name" value={filters.F_name} onChange={handleChange} />
          <input name="L_name" placeholder="Search by Last Name" value={filters.L_name} onChange={handleChange} />
          <input name="P_rank" placeholder="Search by Rank" value={filters.P_rank} onChange={handleChange} />
          <input name="unit_id" placeholder="Search by Unit ID" value={filters.unit_id} onChange={handleChange} />
          <button className="add-btn" onClick={() => setShowForm(true)}>➕ Add Personnel</button>
        </div>
      </div>

      {filtered.length ? <TableView data={filtered} /> : <p className="no-data">No personnel found.</p>}

      {showForm && (
        <AddDataForm endpoint="personnel" fields={fields} onClose={() => setShowForm(false)} onAdd={loadData} />
      )}
    </div>
  );
}
