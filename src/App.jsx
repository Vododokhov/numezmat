import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import CoinsPage from './pages/CoinsPage';
import BanknotesPage from './pages/BanknotesPage';
import MedalsPage from './pages/MedalsPage';
import AdminPanel from './pages/AdminPanel';
import SettingsPage from './pages/SettingsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ActivityHistory from './pages/ActivityHistory';

function App() {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<DashboardPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="coins" element={<CoinsPage />} />
            <Route path="banknotes" element={<BanknotesPage />} />
            <Route path="medals" element={<MedalsPage />} />
            <Route path="admin" element={<AdminPanel />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="activity" element={<ActivityHistory />} />
          </Route>
        </Routes>
    </Router>
  );
}

export default App;