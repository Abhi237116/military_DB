import { useState, useEffect } from 'react';
import { fetchData } from '../api';
import TableView from '../components/TableView';
import AddDataForm from '../components/AddDataForm';
import '../styles/Pages.css';

export default function Resources() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ resource_name: '', assigned_p_id: '', assigned_unit_id: '', start_date: '', end_date: '' });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [showForm, setShowForm] = useState(false);

  const loadData = async () => {
    try {
      const res = await fetchData('resources');
      setData(res);
      setFiltered(res);
    } catch (err) {
      console.error('Failed to fetch resources:', err);
    }
  };

  useEffect(() => { loadData(); }, []);
  useEffect(() => { const t = setTimeout(() => setDebouncedFilters(filters), 400); return () => clearTimeout(t); }, [filters]);
  useEffect(() => {
    const temp = data.filter((r) =>
      (!debouncedFilters.resource_name || r.resource_name?.toLowerCase().includes(debouncedFilters.resource_name.toLowerCase())) &&
      (!debouncedFilters.assigned_p_id || String(r.assigned_p_id).includes(debouncedFilters.assigned_p_id)) &&
      (!debouncedFilters.assigned_unit_id || String(r.assigned_unit_id).includes(debouncedFilters.assigned_unit_id)) &&
      (!debouncedFilters.start_date || r.start_date?.includes(debouncedFilters.start_date)) &&
      (!debouncedFilters.end_date || r.end_date?.includes(debouncedFilters.end_date))
    );
    setFiltered(temp);
  }, [debouncedFilters, data]);

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const fields = [
    { name: 'resource_name', label: 'Resource Name' },
    { name: 'assigned_p_id', label: 'Assigned Personnel ID' },
    { name: 'assigned_unit_id', label: 'Assigned Unit ID' },
    { name: 'start_date', label: 'Start Date' },
    { name: 'end_date', label: 'End Date' },
  ];

  return (
    <div className="page-container container">
      <div className="page-header">
        <h2>📦 Resources</h2>
        <div className="filters">
          {/* <input name="resource_name" placeholder="Search by Resource" value={filters.resource_name} onChange={handleChange} /> */}
          <input name="assigned_p_id" placeholder="Search by Personnel ID" value={filters.assigned_p_id} onChange={handleChange} />
          <input name="assigned_unit_id" placeholder="Search by Unit ID" value={filters.assigned_unit_id} onChange={handleChange} />
          <input name="start_date" placeholder="Search by Start Date" value={filters.start_date} onChange={handleChange} />
          <input name="end_date" placeholder="Search by End Date" value={filters.end_date} onChange={handleChange} />
          <button className="add-btn" onClick={() => setShowForm(true)}>➕ Add Resource</button>
        </div>
      </div>

      {filtered.length ? <TableView data={filtered} /> : <p className="no-data">No resources found.</p>}

      {showForm && (
        <AddDataForm endpoint="resources" fields={fields} onClose={() => setShowForm(false)} onAdd={loadData} />
      )}
    </div>
  );
}
