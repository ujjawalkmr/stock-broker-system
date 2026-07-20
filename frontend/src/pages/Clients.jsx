import React from 'react';
import { usePortalStore } from '../context/PortalContext';
import ClientTable from '../components/ClientTable';

export default function Clients() {
  const { clients } = usePortalStore();
  return (
    <div>
      <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>Global Clients Registry</h2>
      <ClientTable dataset={clients} />
    </div>
  );
}