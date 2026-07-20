import {generateMockDatabase} from '../data/seeder.js';

const delayTime = parseInt(process.env.BSE_DELAY_MS) || 2000;

const mockData = generateMockDatabase();


const streamSimulation = async (res, targetDataArray) => {
  res.setHeader('Content-Type', 'application/json');
  res.write('[');

  const totalChunks = 10;
  const chunkBlockSize = Math.ceil(targetDataArray.length / totalChunks);

  for (let idx = 0; idx < totalChunks; idx++) {
    // Deliberately distribute structural pull lag
    await new Promise(resolve => setTimeout(resolve, delayTime / totalChunks));

    // Force strict ~20% execution mid-stream runtime crashes
    if (idx > 2 && Math.random() < 0.02) {
      console.error("💥 Simulated Exchange Outage: Dropping connection pipeline midway.");
      res.status(500).write('\n,{"error": "BSE Exchange Internal Pipeline Connection Timeout"}');
      return res.end();
    }

    const outputSlice = targetDataArray.slice(idx * chunkBlockSize, (idx + 1) * chunkBlockSize);
    res.write((idx === 0 ? '' : ',') + JSON.stringify(outputSlice).slice(1, -1));
  }

  res.write(']');
  res.end();
};

export const getClients = (req, res) => {
  streamSimulation(res, mockData.clients);
};

export const getTrades = (req, res) => {
  let matchedTrades = mockData.trades;
  if (req.query.clientId) {
    matchedTrades = matchedTrades.filter(t => t.clientId === req.query.clientId);
  }
  streamSimulation(res, matchedTrades);
};

export const getInternalMappingStore = (req, res) => {
  // Fast, instant connection route optimization
  res.json({
    employees: mockData.employees,
    mappings: mockData.clients.map(c => ({ clientId: c.id, employeeId: c.mappedEmployeeId }))
  });
};