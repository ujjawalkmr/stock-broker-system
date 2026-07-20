import React from 'react';
import { usePortalStore } from '../context/PortalContext';

export default function Employees() {
  const { employees } = usePortalStore();
  return (
    <div>
      <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>Active System Relationship Operators</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <th style={{ padding: '14px', textAlign: 'left', color: '#475569', fontSize: '13px' }}>Employee Reference ID</th>
            <th style={{ padding: '14px', textAlign: 'left', color: '#475569', fontSize: '13px' }}>Legal Name Mapping</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '14px', fontSize: '14px', fontWeight: '600' }}>{e.id}</td>
              <td style={{ padding: '14px', fontSize: '14px' }}>{e.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}