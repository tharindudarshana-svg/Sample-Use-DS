import { Routes, Route } from 'react-router-dom';
import { EntgraThemeProvider, EntgraToastProvider } from '@entgra-ui/mantine';
import DashboardPage from './pages/DashboardPage';
import MachinesPage from './pages/MachinesPage';
import ProductionPlansPage from './pages/ProductionPlansPage';

function App() {
  return (
    <EntgraThemeProvider accent="#1D4ED8" radius={10}>
      <EntgraToastProvider>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/machines" element={<MachinesPage />} />
          <Route path="/production-plans" element={<ProductionPlansPage />} />
        </Routes>
      </EntgraToastProvider>
    </EntgraThemeProvider>
  );
}

export default App;
