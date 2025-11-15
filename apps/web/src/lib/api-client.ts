import { config } from "@performo/config";

/**
 * Base URL for API calls from @performo/config.
 * Uses NEXT_PUBLIC_API_URL from environment or defaults to http://localhost:3000
 */
const apiBaseUrl = config.app.baseUrl;

/**
 * Performs API calls against the backend with optional auth token.
 * Works both client-side and server-side (SSR)
 */
export const apiClient = async <T>(
  input: string,
  init?: RequestInit & { token?: string }
): Promise<T> => {
  const { token, ...requestInit } = init ?? {};
  const response = await fetch(`${apiBaseUrl}${input}`, {
    ...requestInit,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(requestInit.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
};
