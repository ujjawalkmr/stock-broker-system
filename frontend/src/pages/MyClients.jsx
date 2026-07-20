import React from 'react';
import { usePortalStore } from '../context/PortalContext';
import ClientTable from '../components/ClientTable';

export default function MyClients() {
  const { clients } = usePortalStore();
  const targetExecutiveUser = 'EMP001'; // Simulated scope binding profile identifier
  
  const individualScopeAccounts = clients.filter(c => c.mappedEmployeeId === targetExecutiveUser);

  return (
    <div>
      <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>My Assigned Accounts Matrix ({targetExecutiveUser})</h2>
      <ClientTable dataset={individualScopeAccounts} />
    </div>
  );
}