import React from 'react';

export default function ClientTable({ dataset }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
      <thead>
        <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <th style={{ padding: '14px', textAlign: 'left', color: '#475569', fontSize: '13px' }}>Client ID</th>
          <th style={{ padding: '14px', textAlign: 'left', color: '#475569', fontSize: '13px' }}>Corporate Designation Title</th>
          <th style={{ padding: '14px', textAlign: 'left', color: '#475569', fontSize: '13px' }}>Assigned Executive Broker ID</th>
        </tr>
      </thead>
      <tbody>
        {dataset.map(c => (
          <tr key={c.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
            <td style={{ padding: '14px', fontSize: '14px', fontWeight: '500' }}>{c.id}</td>
            <td style={{ padding: '14px', fontSize: '14px' }}>{c.name}</td>
            <td style={{ padding: '14px', fontSize: '14px', color: '#64748b' }}>{c.mappedEmployeeId}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}