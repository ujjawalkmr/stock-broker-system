import Employee from '../models/Employee.js';
import Trade from '../models/Trade.js';
import Client from '../models/Client.js';

export const computeFinancialIncentiveLedger = async () => {
  const employees = await Employee.find({}).lean();
  const clients = await Client.find({}).lean();
  const trades = await Trade.find({}).lean();

  const accountExecutiveMappingMap = new Map();
  clients.forEach(c => {
    accountExecutiveMappingMap.set(c.id, c.mappedEmployeeId);
  });

  const matrixTotals = {};
  employees.forEach(emp => {
    matrixTotals[emp.id] = 0.0;
  });

  trades.forEach(trd => {
    const activeRelationshipManagerId = accountExecutiveMappingMap.get(trd.clientId);
    if (activeRelationshipManagerId && matrixTotals[activeRelationshipManagerId] !== undefined) {
      matrixTotals[activeRelationshipManagerId] += parseFloat(trd.brokerage) * 0.005;
    }
  });

  return Object.keys(matrixTotals).map(k => ({
    employeeId: k,
    totalIncentive: matrixTotals[k].toFixed(2)
  }));
};

