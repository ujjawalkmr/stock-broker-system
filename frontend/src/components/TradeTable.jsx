import React from 'react';

export default function TradeTable({ dataset }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
      <thead>
        <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <th style={{ padding: '14px', textAlign: 'left', color: '#475569', fontSize: '13px' }}>Trade Reference ID</th>
          <th style={{ padding: '14px', textAlign: 'left', color: '#475569', fontSize: '13px' }}>Client Source ID</th>
          <th style={{ padding: '14px', textAlign: 'right', color: '#475569', fontSize: '13px' }}>Volume Amount</th>
          <th style={{ padding: '14px', textAlign: 'right', color: '#475569', fontSize: '13px' }}>Brokerage Revenue</th>
          <th style={{ padding: '14px', textAlign: 'center', color: '#475569', fontSize: '13px' }}>Execution Date</th>
        </tr>
      </thead>
      <tbody>
        {dataset.map(t => (
          <tr key={t.tradeId} style={{ borderBottom: '1px solid #f1f5f9' }}>
            <td style={{ padding: '14px', fontSize: '14px', fontWeight: '500' }}>{t.tradeId}</td>
            <td style={{ padding: '14px', fontSize: '14px' }}>{t.clientId}</td>
            <td style={{ padding: '14px', fontSize: '14px', textAlign: 'right', fontWeight: '500' }}>${t.amount.toLocaleString()}</td>
            <td style={{ padding: '14px', fontSize: '14px', textAlign: 'right', color: '#ef4444', fontWeight: '600' }}>${t.brokerage}</td>
            <td style={{ padding: '14px', fontSize: '14px', textAlign: 'center', color: '#64748b' }}>{t.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}