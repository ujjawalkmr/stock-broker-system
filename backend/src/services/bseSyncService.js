import axios from 'axios';
import Employee from '../models/Employee.js';
import Client from '../models/Client.js';
import  Trade from '../models/Trade.js';
import Mapping from '../models/Mapping.js';
import { executeWithResilience } from '../services/retryService.js';
import { sendGlobalBroadcast } from "../config/socket.js";

let operationalStatusText = 'Last sync status unknown. Operating on static database.';
export const getSyncEngineStatus = () => operationalStatusText;

export const runSynchronizationTransactionPipeline = async () => {
  operationalStatusText = 'Syncing... Fetching new batches from Exchange.';
  sendGlobalBroadcast('sync_status', { message: operationalStatusText });

  const rootExchangeUrl = process.env.BSE_API_URL || 'http://localhost:4000';

  try {
    // 1. Fetch internal stable configurations
    const internalMasterResponse = await axios.get(`${rootExchangeUrl}/api/internal/data`);
    const { employees, mappings } = internalMasterResponse.data;

    // 2. Fetch external volatile metrics with resilience parameters
    const rawClientsResponse = await executeWithResilience(() => axios.get(`${rootExchangeUrl}/api/bse/clients`, { timeout: 35000 }));
    const rawTradesResponse = await executeWithResilience(() => axios.get(`${rootExchangeUrl}/api/bse/trades`, { timeout: 35000 }));

    if (rawClientsResponse.data.error || rawTradesResponse.data.error) {
      throw new Error("Exchange API payload response block was broken or cut off mid-stream.");
    }

    // 3. Performance Upsert updates using Mongo Native Bulk Operation Pipelines
    const employeeOps = employees.map(emp => ({
      updateOne: { filter: { id: emp.id }, update: { $set: emp }, upsert: true }
    }));

    const clientOps = rawClientsResponse.data.map(cli => ({
      updateOne: { filter: { id: cli.id }, update: { $set: cli }, upsert: true }
    }));

    const tradeOps = rawTradesResponse.data.map(trd => ({
      updateOne: { filter: { tradeId: trd.tradeId }, update: { $set: trd }, upsert: true }
    }));

    if (employeeOps.length) await Employee.bulkWrite(employeeOps);
    if (clientOps.length) await Client.bulkWrite(clientOps);
    if (tradeOps.length) await Trade.bulkWrite(tradeOps);

    // Refresh configurations mapping array
    await Mapping.deleteMany({});
    if (mappings.length) await Mapping.insertMany(mappings);

    operationalStatusText = `System Synced: Fresh database update complete at ${new Date().toLocaleTimeString()}`;
    sendGlobalBroadcast('sync_status', { message: operationalStatusText });
    sendGlobalBroadcast('data_updated', { timestamp: Date.now() });

  } catch (error) {
    console.error("❌ Sync Service Engine Interruption: ", error.message);
    operationalStatusText = `Sync Defect Encountered. Using local operational cached storage state.`;
    sendGlobalBroadcast('sync_status', { message: operationalStatusText });
  }
};

