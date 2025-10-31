import { useState, useEffect } from 'react';
import { fetchData } from '../api';
import TableView from '../components/TableView';
import AddDataForm from '../components/AddDataForm';
import '../styles/Pages.css';

export default function Training() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ training_name: '', duration: '', start_date: '', end_date: '', t_p_id: '' });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [showForm, setShowForm] = useState(false);

  const loadData = async () => {
    try {
      const res = await fetchData('training');
      setData(res);
      setFiltered(res);
    } catch (err) {
      console.error('Failed to fetch training:', err);
    }
  };

  useEffect(() => { loadData(); }, []);
  useEffect(() => { const t = setTimeout(() => setDebouncedFilters(filters), 400); return () => clearTimeout(t); }, [filters]);
  useEffect(() => {
    const temp = data.filter((t) =>
      (!debouncedFilters.training_name || t.training_name?.toLowerCase().includes(debouncedFilters.training_name.toLowerCase())) &&
      (!debouncedFilters.duration || String(t.duration).includes(debouncedFilters.duration)) &&
      (!debouncedFilters.start_date || t.start_date?.includes(debouncedFilters.start_date)) &&
      (!debouncedFilters.end_date || t.end_date?.includes(debouncedFilters.end_date)) &&
      (!debouncedFilters.t_p_id || String(t.t_p_id).includes(debouncedFilters.t_p_id))
    );
    setFiltered(temp);
  }, [debouncedFilters, data]);

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const fields = [
    { name: 'training_name', label: 'Training Name' },
    // { name: 'duration', label: 'Duration (Days)' },
    { name: 'start_date', label: 'Start Date' },
    { name: 'end_date', label: 'End Date' },
    { name: 't_p_id', label: 'Training ID' },
  ];

  return (
    <div className="page-container container">
      <div className="page-header">
        <h2>🎯 Training</h2>
        <div className="filters">
          <input name="training_name" placeholder="Search by Training Name" value={filters.training_name} onChange={handleChange} />
          {/* <input name="duration" placeholder="Search by Duration" value={filters.duration} onChange={handleChange} /> */}
          {/* <input name="t_p_id" placeholder="Search by training ID" value={filters.t_p_id} onChange={handleChange} /> */}
          <button className="add-btn" onClick={() => setShowForm(true)}>➕ Add Training</button>
        </div>
      </div>

      {filtered.length ? <TableView data={filtered} /> : <p className="no-data">No training found.</p>}

      {showForm && (
        <AddDataForm endpoint="training" fields={fields} onClose={() => setShowForm(false)} onAdd={loadData} />
      )}
    </div>
  );
}
