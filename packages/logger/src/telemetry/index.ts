import { AsyncLocalStorage } from "node:async_hooks";

type TelemetryContext = {
  traceId?: string;
  spanId?: string;
  userId?: string;
};

const asyncLocalStorage = new AsyncLocalStorage<TelemetryContext>();

/**
 * Get current telemetry context
 */
export const getContext = (): TelemetryContext => {
  return asyncLocalStorage.getStore() || {};
};

/**
 * Set telemetry context for the current async scope
 */
export const setContext = <T>(context: TelemetryContext, callback: () => T): T => {
  return asyncLocalStorage.run(context, callback);
};

/**
 * Update current telemetry context
 */
export const updateContext = (updates: Partial<TelemetryContext>): void => {
  const current = getContext();
  const updated = { ...current, ...updates };
  asyncLocalStorage.enterWith(updated);
};
