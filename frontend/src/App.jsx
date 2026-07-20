import React from 'react';
import { PortalProvider } from './context/PortalContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <PortalProvider>
      <Navbar />
      <Dashboard />
    </PortalProvider>
  );
}

export default App;