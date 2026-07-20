import { runSynchronizationTransactionPipeline } from '../services/bseSyncService.js';

export  const initializeAutomatedCronOrchestrator = () => {
  // Pull exchange updates asynchronously every 30 seconds out-of-band
  setInterval(async () => {
    console.log('🔄 Executing out-of-band background sync worker pass...');
    await runSynchronizationTransactionPipeline();
  }, 30000);

  // Trigger initial synchronization immediately upon server startup
  setTimeout(runSynchronizationTransactionPipeline, 1000);
};

