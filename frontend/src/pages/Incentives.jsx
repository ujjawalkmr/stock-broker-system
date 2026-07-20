import React from 'react';
import { usePortalStore } from '../context/PortalContext';

export default function Incentives() {
  const { incentives } = usePortalStore();
  return (
    <div>
      <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>Incentives Payout Allocations Matrix</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <th style={{ padding: '14px', textAlign: 'left', color: '#475569', fontSize: '13px' }}>Employee ID</th>
            <th style={{ padding: '14px', textAlign: 'right', color: '#475569', fontSize: '13px' }}>Calculated Balance Distribution (0.5% Commission)</th>
          </tr>
        </thead>
        <tbody>
          {incentives.map(item => (
            <tr key={item.employeeId} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '14px', fontSize: '14px', fontWeight: '600' }}>{item.employeeId}</td>
              <td style={{ padding: '14px', fontSize: '14px', textAlign: 'right', color: '#16a34a', fontWeight: '700' }}>
                ${parseFloat(item.totalIncentive).toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}