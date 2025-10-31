import { useEffect, useState } from 'react';
import { fetchData } from '../api';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [stats, setStats] = useState({
    units: 0,
    personnel: 0,
    equipment: 0,
    maintenance: 0,
    resources: 0,
    training: 0,
  });

  useEffect(() => {
    // Fetch counts from backend for dashboard summary
    const fetchCounts = async () => {
      const endpoints = ['units', 'personnel', 'equipment', 'maintenance', 'resources', 'training'];
      const results = await Promise.all(endpoints.map((ep) => fetchData(ep)));
      setStats({
        units: results[0].length,
        personnel: results[1].length,
        equipment: results[2].length,
        maintenance: results[3].length,
        resources: results[4].length,
        training: results[5].length,
      });
    };
    fetchCounts();
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-overlay">
        <header className="dashboard-header">
          <h1>MILITARY DATABASE</h1>
          <p className="tagline">Centralized Command and Data Management System</p>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <h2>{stats.units}</h2>
            <p>Units</p>
          </div>
          <div className="stat-card">
            <h2>{stats.personnel}</h2>
            <p>Personnel</p>
          </div>
          <div className="stat-card">
            <h2>{stats.equipment}</h2>
            <p>Equipment</p>
          </div>
          <div className="stat-card">
            <h2>{stats.maintenance}</h2>
            <p>Maintenance</p>
          </div>
          <div className="stat-card">
            <h2>{stats.resources}</h2>
            <p>Resources</p>
          </div>
          <div className="stat-card">
            <h2>{stats.training}</h2>
            <p>Training</p>
          </div>
        </section>
      </div>
    </div>
  );
}
