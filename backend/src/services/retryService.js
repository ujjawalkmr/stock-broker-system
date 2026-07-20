/**
 * Idempotent Network Retry Handler using Exponential Backoff execution curves
 */
export const executeWithResilience = async (targetExecutionPromise, maximumRetryLimits = 3, baselineDelayMs = 1000) => {
  let executionErrors;
  for (let currentAttempt = 0; currentAttempt < maximumRetryLimits; currentAttempt++) {
    try {
      return await targetExecutionPromise();
    } catch (err) {
      executionErrors = err;
      console.warn(`⚠️ Network dropped down stream. Attempting retry sequence [${currentAttempt + 1}/${maximumRetryLimits}] in ${baselineDelayMs}ms...`);
      await new Promise(res => setTimeout(res, baselineDelayMs));
      baselineDelayMs *= 2; // Expand backoff exponential scope window
    }
  }
  throw new Error(`Critical Connection Retries exhausted. Action Failure: ${executionErrors.message}`);
};

