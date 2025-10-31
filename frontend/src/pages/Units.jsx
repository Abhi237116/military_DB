import { useState, useEffect } from 'react';
import { fetchData } from '../api';
import TableView from '../components/TableView';
import AddDataForm from '../components/AddDataForm';
import '../styles/Pages.css';

export default function Units() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ U_name: '', location: '', commander: '' });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [showForm, setShowForm] = useState(false);

  // Fetch data from API
  const loadData = async () => {
    try {
      const res = await fetchData('units');
      setData(res);
      setFiltered(res);
    } catch (err) {
      console.error('Failed to fetch units:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Debounce effect (wait 500 ms after typing)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedFilters(filters);
    }, 500);
    return () => clearTimeout(handler);
  }, [filters]);

  // Apply filter when debounced values change
  useEffect(() => {
    const temp = data.filter((unit) =>
      (!debouncedFilters.U_name ||
        unit.U_name?.toLowerCase().includes(debouncedFilters.U_name.toLowerCase())) &&
      (!debouncedFilters.location ||
        unit.location?.toLowerCase().includes(debouncedFilters.location.toLowerCase())) &&
      (!debouncedFilters.commander ||
        unit.commander?.toLowerCase().includes(debouncedFilters.commander.toLowerCase()))
    );
    setFiltered(temp);
  }, [debouncedFilters, data]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const fields = [
    { name: 'U_name', label: 'Unit Name' },
    { name: 'location', label: 'Location' },
    { name: 'Branch', label: 'Branch' },
    { name: 'cmd_off_id', label: 'Commander ID' },
    { name: 'commander', label: 'Commander' },
  ];

  return (
    <div className="page-container container">
      <div className="page-header">
        <h2>🏘 Units</h2>
        <div className="filters">
          <input
            type="text"
            name="U_name"
            placeholder="Filter by Name"
            value={filters.U_name}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            name="location"
            placeholder="Filter by Location"
            value={filters.location}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            name="commander"
            placeholder="Filter by Commander"
            value={filters.commander}
            onChange={handleFilterChange}
          />
          <button className="add-btn" onClick={() => setShowForm(true)}>
            ➕ Add Unit
          </button>
        </div>
      </div>

      {filtered.length > 0 ? (
        <TableView data={filtered} />
      ) : (
        <p className="no-data">No units found.</p>
      )}

      {showForm && (
        <AddDataForm
          endpoint="units"
          fields={fields}
          onClose={() => setShowForm(false)}
          onAdd={loadData}
        />
      )}
    </div>
  );
}