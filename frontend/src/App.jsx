import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Units from './pages/Units';
import Personnel from './pages/Personnel';
import Equipment from './pages/Equipment';
import Maintenance from './pages/Maintenance';
import Resources from './pages/Resources';
import Training from './pages/Training';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/units" element={<Units />} />
          <Route path="/personnel" element={<Personnel />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/training" element={<Training />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
