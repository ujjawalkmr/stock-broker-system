import React from 'react';
import { usePortalStore } from '../context/PortalContext';

export default function Navbar() {
  const { syncStatus } = usePortalStore();

  return (
    <header style={{ height: '64px', background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', color: '#fff', borderBottom: '1px solid #1e293b' }}>
      <h1 style={{ fontSize: '18px', fontWeight: '700', tracking: '-0.05em' }}>STOCKBROKER BOCK CORE OPS</h1>
      <div style={{ background: '#1e293b', padding: '6px 14px', borderRadius: '4px', fontSize: '13px', color: '#38bdf8', fontWeight: '500' }}>
        {syncStatus}
      </div>
    </header>
  );
}