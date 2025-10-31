import { useState, useEffect } from 'react';
import { fetchData } from '../api';
import TableView from '../components/TableView';
import AddDataForm from '../components/AddDataForm';
import '../styles/Pages.css';

export default function Maintenance() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ equip_id: '', m_type: '', service_rec: '', assign_tech: '' });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [showForm, setShowForm] = useState(false);

  const loadData = async () => {
    try {
      const res = await fetchData('maintenance');
      setData(res);
      setFiltered(res);
    } catch (err) {
      console.error('Failed to fetch maintenance:', err);
    }
  };

  useEffect(() => { loadData(); }, []);
  useEffect(() => { const t = setTimeout(() => setDebouncedFilters(filters), 400); return () => clearTimeout(t); }, [filters]);
  useEffect(() => {
    const temp = data.filter((m) =>
      (!debouncedFilters.equip_id || String(m.equip_id).includes(debouncedFilters.equip_id)) &&
      (!debouncedFilters.m_type || m.m_type?.toLowerCase().includes(debouncedFilters.m_type.toLowerCase())) &&
      (!debouncedFilters.service_rec || m.service_rec?.toLowerCase().includes(debouncedFilters.service_rec.toLowerCase())) &&
      (!debouncedFilters.assign_tech || m.assign_tech?.toLowerCase().includes(debouncedFilters.assign_tech.toLowerCase()))
    );
    setFiltered(temp);
  }, [debouncedFilters, data]);

  const handleChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const fields = [
    { name: 'equip_id', label: 'Equipment ID' },
    { name: 'm_type', label: 'Maintenance Type' },
    { name: 'service_rec', label: 'Service Record' },
    { name: 'assign_tech', label: 'Assigned Technician' },
  ];

  return (
    <div className="page-container container">
      <div className="page-header">
        <h2>🧰 Maintenance</h2>
        <div className="filters">
          <input name="equip_id" placeholder="Search by Equipment ID" value={filters.equip_id} onChange={handleChange} />
          <input name="m_type" placeholder="Search by Type" value={filters.m_type} onChange={handleChange} />
          <input name="service_rec" placeholder="Search by Record" value={filters.service_rec} onChange={handleChange} />
          <input name="assign_tech" placeholder="Search by Technician" value={filters.assign_tech} onChange={handleChange} />
          <button className="add-btn" onClick={() => setShowForm(true)}>➕ Add Record</button>
        </div>
      </div>

      {filtered.length ? <TableView data={filtered} /> : <p className="no-data">No maintenance records found.</p>}

      {showForm && (
        <AddDataForm endpoint="maintenance" fields={fields} onClose={() => setShowForm(false)} onAdd={loadData} />
      )}
    </div>
  );
}
