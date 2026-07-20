import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Clients from './Clients';
import Trades from './Trades';
import MyClients from './MyClients';
import Employees from './Employees';
import Incentives from './Incentives';
import { usePortalStore } from '../context/PortalContext';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('clients');
  const { viewLoading } = usePortalStore();

  if (viewLoading) {
    return (
      <div style={{ height: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyAlling: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' }}>
        <p style={{ fontSize: '15px', color: '#64748b', fontWeight: '500' }}>Reading local cached datastores...</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar currentTab={activeTab} setCurrentTab={setActiveTab} />
      <main style={{ flexGrow: 1, padding: '40px', maxWidth: '1200px' }}>
        {activeTab === 'clients' && <Clients />}
        {activeTab === 'trades' && <Trades />}
        {activeTab === 'myclients' && <MyClients />}
        {activeTab === 'employees' && <Employees />}
        {activeTab === 'incentives' && <Incentives />}
      </main>
    </div>
  );
}