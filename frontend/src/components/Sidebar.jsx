import React from 'react';

export default function Sidebar({ currentTab, setCurrentTab }) {
  const tabs = [
    { id: 'clients', label: 'All Registered Clients' },
    { id: 'trades', label: 'Global Trade Logs' },
    { id: 'myclients', label: 'My Mapped Clients (EMP001)' },
    { id: 'employees', label: 'Active Employees' },
    { id: 'incentives', label: 'Incentives Ledger Matrix' }
  ];

  return (
    <aside style={{ width: '260px', background: '#ffffff', minHeight: 'calc(100vh - 64px)', borderRight: '1px solid #e2e8f0', padding: '24px 16px' }}>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {tabs.map(tab => {
          const isSelected = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              style={{
                width: '100%', padding: '12px 16px', textAlign: 'left', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600',
                backgroundColor: isSelected ? '#3b82f6' : 'transparent',
                color: isSelected ? '#ffffff' : '#475569',
                transition: 'all 0.2s ease'
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}