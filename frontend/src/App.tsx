
import { Navigate, Route, Routes } from 'react-router-dom';

import DashboardLayout from './components/layout/DashboardLayout';
import Overview from './pages/Overview';
import Analysis from './pages/Analysis';
import GeographicAnalysis from './pages/GeographicAnalysis';

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Overview />} />

        <Route path="/analysis" element={<Analysis />} />

        <Route
          path="/geographic"
          element={<GeographicAnalysis />}
        />

        <Route
          path="/data"
          element={<div>Halaman Data Explorer sedang dikembangkan.</div>}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
