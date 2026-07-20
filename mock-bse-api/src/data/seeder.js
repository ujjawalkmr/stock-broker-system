export const generateMockDatabase = () => {
  const employees = Array.from({ length: 20 }, (_, i) => ({
    id: `EMP${String(i + 1).padStart(3, '0')}`,
    name: `Relationship Manager ${i + 1}`
  }));

  const clients = Array.from({ length: 200 }, (_, i) => ({
    id: `CLI${String(1000 + i)}`,
    name: `Client Enterprise ${i + 1}`,
    mappedEmployeeId: employees[i % 20].id
  }));

  const trades = Array.from({ length: 1500 }, (_, i) => {
    const brokerageAmount = Math.floor(Math.random() * 4000) + 100;
    return {
      tradeId: `TRD${String(50000 + i)}`,
      clientId: clients[i % 200].id,
      amount: Math.floor(Math.random() * 800000) + 10000,
      brokerage: brokerageAmount,
      date: new Date(2026, 0, (i % 28) + 1).toISOString().split('T')[0]
    };
  });

  return { employees, clients, trades };
};

