import type { ZodIssue } from "zod";

/**
 * Standard API response payload used across services.
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  errors?: ZodIssue[];
  message?: string;
}

/**
 * Wraps successful payloads to ensure a consistent envelope.
 */
export const createSuccessResponse = <T>(data: T, message?: string): ApiResponse<T> => ({
  success: true,
  data,
  message,
});

/**
 * Wraps error payloads to ensure uniform handling.
 */
export const createErrorResponse = (
  message: string,
  errors?: ZodIssue[]
): ApiResponse<undefined> => ({
  success: false,
  message,
  errors,
});
