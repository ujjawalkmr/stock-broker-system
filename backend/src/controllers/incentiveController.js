import  { computeFinancialIncentiveLedger } from '../services/incentiveService.js';
import  { getSyncEngineStatus } from '../services/bseSyncService.js';

export const getIncentivesDashboardMetric = async (req, res) => {
  try {
    const incentiveLedger = await computeFinancialIncentiveLedger();
    res.json({
      syncStatus: getSyncEngineStatus(),
      incentives: incentiveLedger
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};