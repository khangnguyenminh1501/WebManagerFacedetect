
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Overview from './pages/Overview';
import LiveMonitoring from './pages/LiveMonitoring';
import Events from './pages/Events';
import DriverManagement from './pages/DriverManagement';
import GenericPage from './pages/GenericPage';
import { PAGE_NAMES } from './constants';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex min-h-screen bg-background-light dark:bg-background-dark overflow-hidden">
        <Sidebar />
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/live" element={<LiveMonitoring />} />
            <Route path="/events" element={<Events />} />
            <Route path="/drivers" element={<DriverManagement />} />
            <Route path="/trips" element={<GenericPage name={PAGE_NAMES.TRIPS} />} />
            <Route path="/vehicles" element={<GenericPage name={PAGE_NAMES.VEHICLES} />} />
            <Route path="/rules" element={<GenericPage name={PAGE_NAMES.RULES} />} />
            <Route path="/reports" element={<GenericPage name={PAGE_NAMES.REPORTS} />} />
            <Route path="/settings" element={<GenericPage name={PAGE_NAMES.SETTINGS} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
